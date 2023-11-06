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
import PropTypes from "prop-types";
import RecommendationSearch from "./RecommendationSearch";

class Recommendations extends React.Component {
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
                name: t("recommendations"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", textDecoration:"underline"}} onClick={() => {this.selectedDoc(row.datasetId, row.id)}}>
                   <br/>
                    <div style={{fontWeight: 700}}>{row.recommendations}                       <br/>
                        <br/>
                    </div>
                </div>,
            },
            {
                name: t("date"),
                selector: 'date',
                sortable: false,
                right: true,
            },
        ];

        return (
            <div>
                    {this.state.tab === 1 &&<RecommendationSearch
                        setFilterValue = {this.setFilterValue}
                    />}

                <br/>


                {this.state.tab === 1 && this.state.subTab === 1 && <DataTable
                    title={t("found") + " " + this.props.datasets.length + " " + t("results") }
                    columns={columns}
                    data={this.props.datasets}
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

Recommendations.propTypes = {
    datasets: PropTypes.object,
    documents: PropTypes.object,
    searchTerm: PropTypes.any,
    themes: PropTypes.object,
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(Recommendations));
