import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";

//import PDFViewer from 'pdf-viewer-reactjs'
import history from "../../helpers/history";
import {Routes} from "../../constants/routes";
import DownloadBtn from "../shared/DownloadBtn";


class viewPDF extends React.Component {

    state = {
        numPages: null,
        setNumPages: null,
        pageNumber: 1,
        setPageNumber: 1,
    }

    docviewer = () => {
        history.push(Routes.DOC_VIEWER)
    }

    getTitle = () => {
        let name = ""

        for(let i in this.props.datasets){
            if(this.props.datasets[i].id === this.props.selectedDataset){

                name = this.props.datasets[i].title
            }
        }

        return name
    }

    getFileToDownload = () => {
        for(let i = 0; i< this.props.selectedDatasetFiles.length; i++){
            if(this.props.selectedDatasetFiles[i].id === this.props.selectedDatasetFile){
                return this.props.selectedDatasetFiles[i].fileLocation
            }
        }
    }

    getFileName = () => {
        for(let i = 0; i< this.props.selectedDatasetFiles.length; i++){
            if(this.props.selectedDatasetFiles[i].id === this.props.selectedDatasetFile){
                return this.props.selectedDatasetFiles[i].title
            }
        }
    }

    render() {
        const {t} = this.props;

        return (
            <div className="pdf-container">
                <h1>{this.getTitle()}</h1>

                <DownloadBtn
                    fileName = {this.getFileToDownload()}
                    saveName = {this.getFileName()}
                />

                &nbsp;
                <button className={"btn btn-primary"} onClick={this.docviewer}> Document Viewer</button>
            </div>
        )
    }
}


function mapStateToProps(state) {
    console.log(state)
    return {
        selectedDatasetFiles: state.datasetFiles.data,
        selectedDatasetFile: state.selectedDatasetFile.selectedFile,
        datasets: state.datasets.data,
        selectedDataset: state.selectedDataset.data
    }
}

const matchDispatchToProps = {}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(viewPDF));