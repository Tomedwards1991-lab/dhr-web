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
import {userRoleUtil} from "../../utils/userRoleUtil";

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

        const data = this.props.datasets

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

        return (
            <div>
                <h1> {t("datasets")} </h1>
                <DataTable
                    title={t("datasets")}
                    columns={columns}
                    data={data}
                    selectableRows
                />
                { userRoleUtil.isSuper(this.props.user.userRole) && ReactDOM.createPortal(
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
                        <label
                            htmlFor="title">{t("title")}:</label>
                        <br />
                        <input
                            className={"form-element"}
                            type="text"
                            id="title"
                            name="title"
                            placeholder={t("title")}
                            onChange={this.onNameChange}
                            value={this.state.newTitle}/>
                        <br/>
                        <br />
                        <label htmlFor="description">{t("description")}:</label>
                        <br />
                        <input
                            className={"form-element"}
                            type="text"
                            id="description"
                            onChange={this.onDescriptionChange}
                            name="description"
                            placeholder={t("description")}
                            value={this.state.newSummary}/>
                        <br/>
                        <br/>
                        <label
                            htmlFor="date">{t("year")}</label>
                        <YearPicker
                            id="date"
                            onChange={this.onYearChange}
                        />
                    </form>
                </CenteredModal>
            </div>
        )
    }
}


function mapStateToProps(state){
    console.log(state)
    return {
        user: state.auth.data,
        datasets: state.datasets.data,
    }
}

const matchDispatchToProps = {
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DataSets));