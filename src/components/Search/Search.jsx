import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import DataTable from "react-data-table-component";
import {
    fetchSelectedDatasetFiles,
    setSelectedDataSet,
    setSelectedDatasetFileandDataSetID
} from "../../actions/dataset_actions";
import {fetchDatasets, fetchDocuments} from "../../actions/search_actions"
import history from "../../helpers/history";
import {Routes} from "../../constants/routes";
import DashBoardSearch from "./DashBoardSearch";
import SearchByTheme from "./SearchByTheme";
import PropTypes from "prop-types";

class Search extends React.Component {
    state = {
        tab:this.props.location?.state?.tab ?? 1,
        subTab:1,
        filteredDocumentsByName: [],
        filteredDocumentsByTheme: [],
        filter: "name"
    }

    componentDidMount() {
        fetchDatasets(this.props.searchTerm).then(r => {})
        fetchDocuments(this.props.themes).then(r => {})
        this.filterDocumentsForThemeSearch()
        this.filterDocumentsByName()
    }


    componentDidUpdate(prevProps, prevState, snapshot) {
        if(prevProps.searchTerm !== null && prevProps.searchTerm !== this.props.searchTerm){
            fetchDatasets(this.props.searchTerm).then(r => {})
            this.filterDocumentsByName()
        }

        if(prevProps.documents !== this.props.documents){
            this.filterDocumentsForThemeSearch()
        }

    }

    filterDocumentsByName = () => {

        let filtereddata = [];

        switch(this.state.filter) {
            case "name":
                for(let i in  this.props.documents){
                    if(this.props.documents[i].title.toLowerCase().includes( this.props.searchTerm.toLowerCase())){
                        filtereddata.push(
                            this.props.documents[i]
                        )
                    }
                }
                filtereddata.sort((a,b) => a.title - b.title);
                this.setState({
                    filteredDocumentsByName: filtereddata
                })
                break;
            case "incident-date":
                for(let i in  this.props.documents){
                    if(String(new Date(this.props.documents[i].dateOfIncident).getFullYear()).includes( this.props.searchTerm.toLowerCase())){
                        filtereddata.push(
                            this.props.documents[i]
                        )
                    }
                }
                filtereddata.sort((a,b) => a.dateOfIncident - b.dateOfIncident);
                this.setState({
                    filteredDocumentsByName: filtereddata
                })
                break;
            case "publication-date":
                for(let i in  this.props.documents){
                    if(String(new Date(this.props.documents[i].dateOfPublication).getFullYear()).includes( this.props.searchTerm.toLowerCase())){
                        filtereddata.push(
                            this.props.documents[i]
                        )
                    }
                }
                filtereddata.sort((a,b) => a.dateOfPublication - b.dateOfPublication);
                this.setState({
                    filteredDocumentsByName: filtereddata
                })
                break;
            case "organisation":
                for(let i in  this.props.documents){
                    if(this.props.documents[i].organisation.toLowerCase().includes( this.props.searchTerm.toLowerCase())){
                        filtereddata.push(
                            this.props.documents[i]
                        )
                    }
                }
                filtereddata.sort((a,b) => a.organisation - b.organisation);
                this.setState({
                    filteredDocumentsByName: filtereddata
                })
                break;
            case "report-type":
                for(let i in  this.props.documents){
                    if(this.props.documents[i].reportType.toLowerCase().includes( this.props.searchTerm.toLowerCase())){
                        filtereddata.push(
                            this.props.documents[i]
                        )
                    }
                }
                filtereddata.sort((a,b) => a.reportType - b.reportType);
                this.setState({
                    filteredDocumentsByName: filtereddata
                })
                break;
            default:
                for(let i in  this.props.documents){
                    if(this.props.documents[i].title.toLowerCase().includes( this.props.searchTerm.toLowerCase())){
                        filtereddata.push(
                            this.props.documents[i]
                        )
                    }
                }
                this.setState({
                    filteredDocumentsByName: filtereddata
                })
        }
    }

    filterDocumentsForThemeSearch = () => {
        let filtereddata = [];

        for(let i in  this.props.documents){
            if(this.getPercent(this.props.documents[i]) > 0){
                filtereddata.push(
                    this.props.documents[i]
                )
            }
        }

        this.setState({
            filteredDocumentsByTheme: filtereddata
        })

    }

    selected = (id) => {
        setSelectedDataSet(id)
        history.push(Routes.VIEW_DATASET)
    }


    selectedDoc =  async (datasetId, fileId) => {
        await setSelectedDatasetFileandDataSetID(datasetId, fileId).then(async r => {
            await fetchSelectedDatasetFiles(datasetId).finally(r => {
                history.push(Routes.VIEW_PDF)
            })
        })
    }

    getPercent = (row) => {
        let searchThemes = this.props.themes;
        let docThemes = row.themes ? row.themes.split(","): [] ;

        let matches = 0;
        let total = 0;
        let noSearchThemes = 0

        for(let i in docThemes){
            noSearchThemes = 0
            for(let j in searchThemes){
                if(docThemes[i] === searchThemes[j]){
                    matches += 1
                }
                total += 1
                noSearchThemes += 1

            }
        }

        if(matches < noSearchThemes){
            return 0.00
        }

        return !isNaN(matches/total * 100) ? (matches/total * 100).toFixed(2) : (0).toFixed(2)
    }


    setFilterValue = (filter) => {
        this.setState({
            filter: filter
        })
    }


    render() {
        const {t} = this.props;

        const columns = [
            {
                name: t("title"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={ () => {this.selected(row.id)}}><div  style={{ fontWeight: 700 }}>{row.title}</div>{row.summary} </div>,
            },
            {
                name: t("date"),
                selector: 'date',
                sortable: false,
                right: true,
            },
        ];
        const dcolumns = [
            {
                name: t("title"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={() => {this.selectedDoc(row.datasetId, row.id)}}>
                    <div style={{fontWeight: 700}}>{row.title}</div>
                </div>,
            },
            {
                name: t("date_of_publication"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={() => {this.selectedDoc(row.datasetId, row.id)}}>
                    <div style={{fontWeight: 700}}>{row.dateOfPublication.split("T")[0]}</div>
                </div>,
            },
            {
                name: t("date_of_incident"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={() => {this.selectedDoc(row.datasetId, row.id)}}>
                    <div style={{fontWeight: 700}}>{row.dateOfIncident.split("T")[0]}</div>
                </div>,
            },
            {
                name: t("type_of_report"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={() => {this.selectedDoc(row.datasetId, row.id)}}>
                    <div style={{fontWeight: 700}}>{row.reportType}</div>
                </div>,
            },
            {
                name: t("organisation"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={() => {this.selectedDoc(row.datasetId, row.id)}}>
                    <div style={{fontWeight: 700}}>{row.organisation}</div>
                </div>,
            },
            {
                name: t("relevance"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={() => {this.selectedDoc(row.datasetId, row.id)}}>
                    <div style={{fontWeight: 700}}>{this.getPercent(row)} %</div>
                </div>,
            },
            {
                sortable: false,
                right: true,
            },
        ];

        const documents = [
            {
                name: t("title"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={() => {this.selectedDoc(row.datasetId, row.id)}}>
                    <div style={{fontWeight: 700}}>{row.title}</div>
                </div>,
            },
            {
                name: t("date_of_publication"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={() => {this.selectedDoc(row.datasetId, row.id)}}>
                    <div style={{fontWeight: 700}}>{row.dateOfPublication.split("T")[0]}</div>
                </div>,
            },
            {
                name: t("date_of_incident"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={() => {this.selectedDoc(row.datasetId, row.id)}}>
                    <div style={{fontWeight: 700}}>{row.dateOfIncident.split("T")[0]}</div>
                </div>,
            },
            {
                name: t("type_of_report"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={() => {this.selectedDoc(row.datasetId, row.id)}}>
                    <div style={{fontWeight: 700}}>{row.reportType}</div>
                </div>,
            },
            {
                name: t("organisation"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={() => {this.selectedDoc(row.datasetId, row.id)}}>
                    <div style={{fontWeight: 700}}>{row.organisation}</div>
                </div>,
            },
            {
                sortable: false,
                right: true,
            },
        ];

        return (
            <div>
                <div className={"card"}>
                    {false && <div style={{display:'inline-block'}}>
                        <button className={this.state.tab === 1 ? "tab-button selected" : "tab-button" } onClick={()=>{this.setState({tab:1})}}>{t("search")}</button>
                        <button className={this.state.tab === 2 ? "tab-button selected" : "tab-button" }  style={{width:'50%'}} onClick={()=>{this.setState({tab:2})}}>{t("search_by_theme")}</button>
                    </div>}

                    {this.state.tab === 1 &&<DashBoardSearch
                        setFilterValue = {this.setFilterValue}
                        buttonHidden = {true}
                        showFilters = {this.state.subTab === 2}
                    />}
                    {this.state.tab === 2 && <SearchByTheme  passedTags = {this.props.location?.state?.tab === 2 ? this.props.searchTerm : null} />}
                </div>
                <br/>

                {false &&this.state.tab === 1 && <div>
                    <button className={this.state.subTab === 1 ? "tab-button selected" : "tab-button" } onClick={()=>{this.setState({subTab:1})}}>{t("datasets")}</button>
                    <button className={this.state.subTab === 2 ? "tab-button selected" : "tab-button" }  style={{width:'50%'}} onClick={()=>{this.setState({subTab:2})}}>{t("documents")}</button>
                </div>}


                {false && this.state.tab === 1 && this.state.subTab === 1 && <DataTable
                    title={t("found") + " " + this.props.datasets.length + " " + t("results") }
                    columns={columns}
                    data={this.props.datasets}
                />}
                {//{this.state.tab === 1 && this.state.subTab === 2 &&
                }
                {true && <DataTable
                    title={t("found") + " " + this.state.filteredDocumentsByName.length + " " + t("results") }
                    columns={documents}
                    data={this.state.filteredDocumentsByName}
                />}
                {false && this.state.tab === 2 && <DataTable
                    title={t("found") + " " + this.state.filteredDocumentsByTheme.length + " " + t("results") }
                    columns={dcolumns}
                    data={this.state.filteredDocumentsByTheme}
                />}
            </div>
        )
    }
}


function mapStateToProps(state){
    return {
        datasets: state.search.data,
        documents: state.search.documents,
        searchTerm: state.search.term,
        themes: state.search.themes
    }
}

const matchDispatchToProps = {
}

Search.propTypes = {
    datasets: PropTypes.object,
    documents: PropTypes.object,
    searchTerm: PropTypes.any,
    themes: PropTypes.object,
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(Search));
