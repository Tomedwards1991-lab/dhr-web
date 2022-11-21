import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import DataTable from "react-data-table-component";
import * as ReactDOM from "react-dom";
import CenteredModal from "../shared/CenteredModal";
import {fetchSelectedDatasetFiles, addFileToDataset, setSelectedDataSet, setSelectedDatasetFile} from "../../actions/dataset_actions";
import history from "../../helpers/history";
import {Routes} from "../../constants/routes";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Upload from "../Upload/Upload";


class DataSet extends React.Component {

    state = {
        showAddModal: false,
        selectedFile: "",
        dateOfPublication: 0,
        dateOfIncident:0,
        reportType: "",
        organisation: "",
        fileLocation:"",
        title:""
    }

    selected = (id) => {
        setSelectedDatasetFile(id).then(r => {
            console.log(r)
            history.push(Routes.VIEW_PDF)
        })
    }

    componentDidMount() {
        fetchSelectedDatasetFiles(this.props.selectedDataset).then(r => {
        })
    }

    setPublicationDate = (date) => {
        this.setState({
            dateOfPublication : date
        })
    }

    setIncidentDate = (date) => {
        this.setState({
            dateOfIncident : date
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

        console.log(this.state)
        let form = {
            datasetId: this.props.selectedDataset,
            title: this.state.title,
            dateOfIncident: this.state.dateOfIncident,
            dateOfPublication: this.state.dateOfPublication,
            reportType: this.state.reportType,
            fileLocation: this.state.fileLocation,
            organisation: this.state.organisation
        }

        console.log(form)

        addFileToDataset(form).then(r => {
            fetchSelectedDatasetFiles(this.props.selectedDataset).then(r => {
            })
        })
        this.onHideAddModal()

    }


    changeHandler = (evt) => {
        console.log(evt.target.files[0])
        let file = evt.target.value.split("\\");
        file = file[file.length - 1]

        this.setState({ selectedFile: evt.target.files[0] });


      /*  this.setState({
            selectedFileName: file
        }) */

    }

    getTitle = (blank) => {
        for (let i in this.props.datasets) {
            if (this.props.datasets[i].id === this.props.selectedDataset) {
                return this.props.datasets[i].title
            }
        }

        return blank
    }

    onReportTypeChange = (evt) => {
        this.setState({
            reportType : evt.target.value
        })
    }

    fileUploadComplete = (fileName) => {
        this.setState({fileLocation: fileName.create_upload_file[0]})
    }

    setFileName = (file) => {
        this.setState({title:file.name})
    }

    onOrgChange = (evt) => {
        this.setState({
            organisation : evt.target.value
        })
    }

    render() {
        let domNode = document.getElementById("new-btn")

        const {t} = this.props;

        const data = this.props.selectedDatasetFiles


        const columns = [
            {
                name: t("title"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", "text-decoration":"underline"}} onClick={() => {this.selected(row.id)}}>
                    <div style={{fontWeight: 700}}>{row.title}</div>
                </div>,
            },
            {
                name: t("date_of_publication"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", "text-decoration":"underline"}} onClick={() => {this.selected(row.id)}}>
                    <div style={{fontWeight: 700}}>{row.dateOfPublication.split("T")[0]}</div>
                </div>,
            },
            {
                name: t("date_of_incident"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", "text-decoration":"underline"}} onClick={() => {this.selected(row.id)}}>
                    <div style={{fontWeight: 700}}>{row.dateOfIncident.split("T")[0]}</div>
                </div>,
            },
            {
                name: t("type_of_report"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", "text-decoration":"underline"}} onClick={() => {this.selected(row.id)}}>
                    <div style={{fontWeight: 700}}>{row.reportType}</div>
                </div>,
            },
            {
                name: t("organisation"),
                sortable: false,
                cell: row => <div style={{"cursor":"pointer", "text-decoration":"underline"}} onClick={() => {this.selected()}}>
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
                        <label
                            htmlFor="reportType">{t("type_of_report")} :</label>
                        <br />
                        <input id="reportType"
                               type="text"
                               name="file"
                               value={this.state.reportType}
                               onChange={this.onReportTypeChange}/>
                        <br/>
                        <br/>
                        <label
                            htmlFor="dateOfPub">{t("date_of_publication")}:</label>
                        <br />
                        <DatePicker id="dateOfPub" selected={this.state.dateOfPublication} onChange={(date) => this.setPublicationDate(date)} />
                        <br/>
                        <br/>
                        <label
                            htmlFor="dateOfInc">{t("date_of_incident")}:</label>
                        <br />
                        <DatePicker id="dateOfInc" selected={this.state.dateOfIncident} onChange={(date) => this.setIncidentDate(date)} />
                        <br/>
                        <br/>
                        <label
                            htmlFor="reportType">{t("organisation")} :</label>
                        <br/>
                        <input id="organisation"
                               type="text"
                               name="file"
                               value={this.state.organisation}
                               onChange={this.onOrgChange}/>

                        <br/>
                        <br/>
                        <Upload
                            fileUploadComplete = {this.fileUploadComplete}
                            setFileName = {this.setFileName}
                        />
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