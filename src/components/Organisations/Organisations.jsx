import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import DataTable from "react-data-table-component";
import * as ReactDOM from "react-dom";
import CenteredModal from "../shared/CenteredModal";



class Organisations extends React.Component {

    state = {
        showAddModal: false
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
        alert("boo")
    }

    componentDidMount() {

    }

    render() {

        let domNode = document.getElementById("new-btn")


        const {t} = this.props;

        // this will need to be replaced by an API call
        const data = [{ id: 1, title: 'Cardiff University', summary: "A University located in the Wales' capital city", expanderDisabled: true }, { id: 2, title: 'USW', summary: "A University located in Newport South Wales", expanderDisabled: true }];

        const columns = [
            {
                name: t("title"),
                sortable: false,
                cell: row => <div><div style={{ fontWeight: 700 }}>{row.title}</div>{row.summary}</div>,
            }
        ];


        return (

            <div>
                <h1> {t("organisations")} </h1>

                <DataTable
                    title={t("organisations")}
                    columns={columns}
                    data={data}
                    selectableRows
                    selectableRowsComponentProps={{ inkDisabled: true }}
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

                </CenteredModal>

            </div>
        )
    }
}


function mapStateToProps(state){
    return {
    }
}

const matchDispatchToProps = {
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(Organisations))