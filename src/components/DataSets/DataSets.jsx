import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import DataTable from "react-data-table-component";
import * as ReactDOM from "react-dom";
import CenteredModal from "../shared/CenteredModal";



class DataSets extends React.Component {

    state = {
        showAddModal: false

    }

    componentDidMount() {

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

    render() {
        let domNode = document.getElementById("new-btn")

        const {t} = this.props;

        // this will need to be replaced by an API call
        const data = [{ id: 1, title: 'Domestic Abuse', summary: 'Historic cases collected by Gwent Police of domestic abuse interviews',  date: '2021', expanderDisabled: true }];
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
                <h1> {t("datasets")} </h1>

                <DataTable
                    title={t("datasets")}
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
        datasets: state.datasets,
    }
}

const matchDispatchToProps = {
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DataSets));