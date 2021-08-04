import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import DataTable from "react-data-table-component";
import * as ReactDOM from "react-dom";
import CenteredModal from "../shared/CenteredModal";
import YearPicker from "react-year-picker";
import {createDataSet, fetchDatasets, setSelectedDataSet} from "../../actions/dataset_actions";
import history from "../../helpers/history";
import {Routes} from "../../constants/routes";



class DataSets extends React.Component {

    state = {
        showAddModal: false,
        newTitle: "",
        newSummary: "",
        newYear: ""
    }
    componentDidMount() {
        fetchDatasets().then(r => {})
    }


    onShowAddModal = () => {
        this.setState({
            showAddModal: true
        })
    }

    onHideAddModal = () => {
        this.setState({
            showAddModal: false
        })
    }

    onConfirmAddModal = () => {
        let form = {
            title: this.state.newTitle,
            summary: this.state.newSummary,
            year: this.state.newYear
        }

        createDataSet(form).then(r => { fetchDatasets().then(r => {})})

        this.onHideAddModal()

    }

    onYearChange = (year) => {
        this.setState({
            newYear: year
        })
    }

    onNameChange = (evt) => {
        this.setState({
            newTitle : evt.target.value
        })

    }


    onDescriptionChange = (evt) => {
        this.setState({
            newSummary : evt.target.value
        })

    }

    selected = (id) => {
        setSelectedDataSet(id)
        history.push(Routes.VIEW_DATASET)
    }

    render() {
        let domNode = document.getElementById("new-btn")

        const {t} = this.props;

        // this will need to be replaced by an API call
        const data = this.props.datasets


        const columns = [
            {
                name: t("title"),
                sortable: false,
                cell: row => <div onClick={ () => {this.selected(row.id)}}><div  style={{ fontWeight: 700 }}>{row.title}</div>{row.summary} </div>,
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
                <h1> {t("datasets")} </h1>

                <DataTable
                    title={t("datasets")}
                    columns={columns}
                    data={data}
                    selectableRows
                />

                {ReactDOM.createPortal(
                    <div className="blue-button-container" onClick={this.onShowAddModal}>
                            <i className="add-new-button fa fa-plus"/>
                    </div>,domNode
                )}

                <CenteredModal title={t("add_new")}
                               show={this.state.showAddModal}
                               onHide={this.onHideAddModal}
                               onConfirm={this.onConfirmAddModal}
                >

                    <form>
                        <label htmlFor="title">Title:</label>
                        <br />
                        <input type="text" id="title" name="title" onChange={this.onNameChange} value={this.state.newTitle}/>
                        <br/>

                        <label htmlFor="description">Description:</label>
                        <br />
                        <input type="text" id="description" onChange={this.onDescriptionChange} name="description" value={this.state.newSummary}/>
                        <br/>
                        <br/>

                        <YearPicker
                            onChange={this.onYearChange}
                        />


                    </form>



                </CenteredModal>

            </div>
        )
    }
}


function mapStateToProps(state){
    return {
        datasets: state.datasets.data,
    }
}

const matchDispatchToProps = {
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DataSets));