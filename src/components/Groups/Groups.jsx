import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import DataTable from "react-data-table-component";
import * as ReactDOM from "react-dom";
import CenteredModal from "../shared/CenteredModal";
import YearPicker from "react-year-picker";
import {addGroups, fetchGroups} from "../../actions/group_actions";
import {userRoleUtil} from "../../utils/userRoleUtil";



class Groups extends React.Component {

    state = {
        showAddModal: false,
        newTitle: "",
        newSummary: "",
        newYear: ""

    }

    onDescriptionChange = (evt) => {
        this.setState({
            newSummary : evt.target.value
        })
    }

    onNameChange = (evt) => {
        this.setState({
            newTitle : evt.target.value
        })
    }

    onConfirmAddModal = () => {
        let form = {
            title: this.state.newTitle,
            summary: this.state.newSummary,
            year: this.state.newYear
        }
        addGroups(form).then(r => { fetchGroups().then(r => {})})
        this.onHideAddModal()
    }

    componentDidMount() {
        fetchGroups().then(r => {})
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

    onYearChange = (year) => {
        this.setState({
            newYear: year
        })
    }

    render() {
        let domNode = document.getElementById("new-btn")
        const {t} = this.props;
        const data = this.props.groups
        const columns = [
            {
                name: t("title"),
                sortable: false,
                cell: row => <div><div style={{ fontWeight: 700 }}>{row.title}</div>{row.summary}</div>,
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
                <h1> {t("groups")} </h1>

                <DataTable
                    title={t("groups")}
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
    return {
        user: state.auth.data,
        groups: state.groups.data,
    }
}
const matchDispatchToProps = {
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(Groups))