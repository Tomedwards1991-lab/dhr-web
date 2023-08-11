import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import DataTable from "react-data-table-component";
import CenteredModal from "../shared/CenteredModal";
import {addOrganisation, fetchOrganisations} from "../../actions/organisation_actions"
import {userRoleUtil} from "../../utils/userRoleUtil";
import PropTypes from "prop-types";

class Organisations extends React.Component {

    state = {
        showAddModal: false,
        newTitle: "",
        newSummary: ""
    }

    onShowAddModal = () => {
        this.setState({
            showAddModal: true
        })
    }

    onConfirmAddModal = () => {
        let form = {
            title: this.state.newTitle,
            summary: this.state.newSummary,
            year: this.state.newYear
        }
        addOrganisation(form).then(r => { fetchOrganisations().then(r => {})})
        this.onHideAddModal()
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

    onHideAddModal = () => {
        this.setState({
            showAddModal: false
        })
    }


    componentDidMount() {
        fetchOrganisations().then(r => {})
    }

    render() {
        const {t} = this.props;
        const data = this.props.organisations
        const columns = [
            {
                name: t("title"),
                sortable: false,
                cell: row => <div><div style={{ fontWeight: 700 }}>{row.title}</div>{row.summary}</div>,
            }
        ];


        return (
            <div className={"card"}>
                <h1> {t("organisations")} </h1>

                { userRoleUtil.isSuper(this.props.user.userRole) &&
                    <div className="blue-button-container" onClick={this.onShowAddModal}>
                        <i className="add-new-button fa fa-plus"/>
                    </div>
                }

                <DataTable
                    title={t("organisations")}
                    columns={columns}
                    data={data}
                    selectableRows
                />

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
                    </form>

                </CenteredModal>

            </div>
        )
    }
}


function mapStateToProps(state){
    return {
        user: state.auth.data,
        organisations: state.organisations.data,
    }
}

const matchDispatchToProps = {
}

Organisations.propTypes = {
    user: PropTypes.object,
    organisations: PropTypes.object
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(Organisations))