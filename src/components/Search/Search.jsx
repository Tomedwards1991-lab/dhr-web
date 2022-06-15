import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import DataTable from "react-data-table-component";
import {setSelectedDataSet} from "../../actions/dataset_actions";
import {fetchDatasets, fetchDocuments} from "../../actions/search_actions"
import history from "../../helpers/history";
import {Routes} from "../../constants/routes";
import DashBoardSearch from "./DashBoardSearch";
import SearchByTheme from "./SearchByTheme";

class Search extends React.Component {
    state = {
        tab:1
    }

    componentDidMount() {
        fetchDatasets(this.props.searchTerm).then(r => {})
        fetchDocuments(this.props.themes).then(r => {})
    }


    componentDidUpdate(prevProps, prevState, snapshot) {
        if(prevProps.searchTerm !== null && prevProps.searchTerm !== this.props.searchTerm){
            fetchDatasets(this.props.searchTerm).then(r => {})
        }
        if(prevProps.themes !== null && prevProps.themes !== this.props.themes){
            fetchDocuments(this.props.themes).then(r => {})
        }

        if(prevProps.themes !== null && prevProps.themes !== this.props.themes){
        }
    }

    selected = (id) => {
        setSelectedDataSet(id)
        history.push(Routes.VIEW_DATASET)
    }

    selectedDoc = (row) => {
        let gotoPDF = 0;
        if(row.id === 1){
            gotoPDF = 5
        }
        if(row.id === 2){
            gotoPDF = 4
        }
        if(row.id === 3){
            gotoPDF = 3
        }
        if(row.id === 4){
            gotoPDF = 2
        }
        if(row.id === 5){
            gotoPDF = 1
        }


        setSelectedDataSet(gotoPDF)
        history.push(Routes.VIEW_PDF)
    }

    getPercent = (row) => {
        let searchThemes = this.props.themes;
        let docThemes = row.themes ? row.themes.split(","): [] ;

        let matches = 0;
        let total = 0;

        for(let i in docThemes){
            for(let j in searchThemes){
                if(docThemes[i] === searchThemes[j]){
                    matches += 1
                }
                    total += 1

            }
        }

        return !isNaN(matches/total * 100) ? (matches/total * 100).toFixed(2) : (0).toFixed(2)
    }


    render() {
        const {t} = this.props;

        const data = this.props.datasets
        const docdata = this.props.documents

        let filtereddata = [];

        for(let i in  docdata){
            if(this.getPercent(docdata[i]) > 0){
                filtereddata.push(
                    docdata[i]
                )
            }
        }

        const columns = [
            {
                name: t("title"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", "text-decoration":"underline"}} onClick={ () => {this.selected(row.id)}}><div  style={{ fontWeight: 700 }}>{row.title}</div>{row.summary} </div>,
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
                cell: row => <div style={{"cursor":"pointer", "text-decoration":"underline"}} onClick={() => {this.selectedDoc(row)}}>
                    <div style={{fontWeight: 700}}>{row.title}</div>
                </div>,
            },
            {
                name: t("date_of_publication"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", "text-decoration":"underline"}} onClick={() => {this.selectedDoc(row)}}>
                    <div style={{fontWeight: 700}}>{row.dateOfPublication.split("T")[0]}</div>
                </div>,
            },
            {
                name: t("date_of_incident"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", "text-decoration":"underline"}} onClick={() => {this.selectedDoc(row)}}>
                    <div style={{fontWeight: 700}}>{row.dateOfIncident.split("T")[0]}</div>
                </div>,
            },
            {
                name: t("type_of_report"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", "text-decoration":"underline"}} onClick={() => {this.selectedDoc(row)}}>
                    <div style={{fontWeight: 700}}>{row.reportType}</div>
                </div>,
            },
            {
                name: t("organisation"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", "text-decoration":"underline"}} onClick={() => {this.selectedDoc(row)}}>
                    <div style={{fontWeight: 700}}>{row.organisation}</div>
                </div>,
            },
            {
                name: t("relevance"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", "text-decoration":"underline"}} onClick={() => {this.selectedDoc(row)}}>
                    <div style={{fontWeight: 700}}>{this.getPercent(row)} %</div>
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
                    <div style={{display:'inline-block'}}>
                        <button className={this.state.tab === 1 ? "tab-button selected" : "tab-button" } onClick={()=>{this.setState({tab:1})}}>{t("search")}</button>
                        <button className={this.state.tab === 2 ? "tab-button selected" : "tab-button" }  style={{width:'50%'}} onClick={()=>{this.setState({tab:2})}}>{t("search_by_theme")}</button>
                    </div>

                    {this.state.tab === 1 &&<DashBoardSearch
                        buttonHidden = {true}
                    />}
                    {this.state.tab === 2 && <SearchByTheme/>}
                </div>
                <br/>
                {this.state.tab === 1 && <DataTable
                    title={t("results")}
                    columns={columns}
                    data={data}
                    selectableRows
                />}
                {this.state.tab === 2 && <DataTable
                    title={t("results")}
                    columns={dcolumns}
                    data={filtereddata}
                    selectableRows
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

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(Search));