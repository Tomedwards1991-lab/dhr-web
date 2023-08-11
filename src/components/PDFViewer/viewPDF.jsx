import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";

import PDFViewer from 'pdf-viewer-reactjs'
import history from "../../helpers/history";
import {Routes} from "../../constants/routes";
import DownloadBtn from "../shared/DownloadBtn";
import axios from "axios";
import {GET_FILE_BY_NAME} from "../../constants/api_paths";
import PropTypes from "prop-types";


class viewPDF extends React.Component {

    state = {
        numPages: null,
        pageNumber: 1,
        url:"",
        href:"",
        urlLoaded:false
    }

    docviewer = () => {
        history.push({pathname:Routes.DOC_VIEWER, state:{
                documentId: this.getFileToDownload()
            }})
    }

    componentWillUnmount() {
        URL.revokeObjectURL(this.state.href);
    }

    componentDidMount() {
        axios({
            url: GET_FILE_BY_NAME,
            method: 'GET',
            params: {
                fileName: this.getFileToDownload()
            },
            responseType: 'blob',
        }).then((response) => {
            const href = URL.createObjectURL(response.data);
            const link = document.createElement('a');
            link.href = href;
            link.setAttribute('download', "tempfile.pdf");
            this.setState({
                url:link,
                href:href,
                urlLoaded:true
            })

            return link
        });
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
            <div className="pdf-container" style={{marginTop:"8rem"}}>
                <h1>{this.getTitle()}</h1>

                <DownloadBtn
                    fileName = {this.getFileToDownload()}
                    saveName = {this.getFileName()}
                />

                &nbsp;
                <button className={"btn btn-primary"} onClick={this.docviewer}>  {t("document_viewer")} </button>
                {this.state.urlLoaded && <PDFViewer
                    navigation ={{
                        css: {
                            previousPageBtn:  "fa-arrow-left fa",
                            nextPageBtn:  "fa-arrow-right fa",
                            rotateLeftBtn:  "fa-undo fa",
                            rotateRightBtn:  "fa-redo fa",
                            resetRotationBtn:  "fa-sync fa",
                        }
                    }}
                    document={{
                         url:this.state.url
                    }}
                    hideZoom={true}
                />}
            </div>
        )
    }
}


function mapStateToProps(state) {
    return {
        selectedDatasetFiles: state.datasetFiles.data,
        selectedDatasetFile: state.selectedDatasetFile.selectedFile,
        datasets: state.datasets.data,
        selectedDataset: state.selectedDataset.data
    }
}

viewPDF.propTypes = {
    selectedDatasetFiles: PropTypes.object,
    selectedDatasetFile: PropTypes.number,
    datasets: PropTypes.object,
    selectedDataset: PropTypes.number
}

const matchDispatchToProps = {}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(viewPDF));