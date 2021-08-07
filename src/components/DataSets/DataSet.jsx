import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import DataTable from "react-data-table-component";
import * as ReactDOM from "react-dom";
import CenteredModal from "../shared/CenteredModal";
import {fetchSelectedDatasetFiles, addFileToDataset} from "../../actions/dataset_actions";


class DataSet extends React.Component {

    state = {
        showAddModal: false,
        selectedFile: ""
    }

    componentDidMount() {
        fetchSelectedDatasetFiles(this.props.selectedDataset).then(r => {
        })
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
            datasetId: this.props.selectedDataset,
            title: this.state.selectedFile,
        }

        addFileToDataset(form).then(r => {
            fetchSelectedDatasetFiles(this.props.selectedDataset).then(r => {
            })
        })
        this.onHideAddModal()

    }


    changeHandler = (evt) => {
        let file = evt.target.value.split("\\");
        file = file[file.length - 1]

        this.setState({
            selectedFile: file
        })

    }

    getTitle = (blank) => {
        for (let i in this.props.datasets) {
            if (this.props.datasets[i].id === this.props.selectedDataset) {
                return this.props.datasets[i].title
            }
        }

        return blank
    }

    render() {
        let domNode = document.getElementById("new-btn")

        const {t} = this.props;

        const data = this.props.selectedDatasetFiles


        const columns = [
            {
                name: t("title"),
                sortable: false,
                cell: row => <div>
                    <div style={{fontWeight: 700}}>{row.title}</div>
                </div>,
            },
            {
                sortable: false,
                right: true,
            },
        ];

        return (
            <div>
                <h1> {this.getTitle(t("no_dataset_selected"))} </h1>
                <DataTable
                    title={t("files")}
                    columns={columns}
                    data={data}
                    selectableRows
                    selectableRowsComponentProps={{inkDisabled: true}}
                />

                {ReactDOM.createPortal(
                    <div className="blue-button-container"
                         onClick={this.onShowAddModal}>
                        <i className="add-new-button fa fa-plus"/>
                    </div>, domNode
                )}

                <CenteredModal title={t("add_new")}
                               show={this.state.showAddModal}
                               onHide={this.onHideAddModal}
                               onConfirm={this.onConfirmAddModal}
                >
                    <div>
                        <input type="file"
                               name="file"
                               accept="application/pdf"
                               onChange={this.changeHandler}/>
                    </div>

                </CenteredModal>

            </div>
        )
    }
}


function mapStateToProps(state) {
    return {
        selectedDatasetFiles: state.datasetFiles.data,
        datasets: state.datasets.data,
        selectedDataset: state.selectedDataset.data
    }
}

const matchDispatchToProps = {}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DataSet));