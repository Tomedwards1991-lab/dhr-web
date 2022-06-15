import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import samplePDF from '../../resources/dummy.pdf';
import DHR2 from '../../resources/DHR2.pdf';
import Brent from '../../resources/Brent.pdf';
import Barking from '../../resources/Barking.pdf';
import Birmingham from '../../resources/Birmingham.pdf';
import Basildon from '../../resources/Basildon.pdf';

import PDFViewer from 'pdf-viewer-reactjs'
import history from "../../helpers/history";
import {Routes} from "../../constants/routes";


class viewPDF extends React.Component {

    state = {
        numPages: null,
        setNumPages: null,
        pageNumber: 1,
        setPageNumber: 1,
    }


    getPDF = () => {
            switch(this.props.selectedDataset) {
                case 1:
                    return DHR2
                case 2:
                    return Brent
                case 3:
                    return Barking
                case 4:
                    return Birmingham
                case 5:
                    return Basildon
                default:
                    return samplePDF
            }
    }


    docviewer = () => {
        history.push(Routes.DOC_VIEWER)
    }

    getTitle = () => {
        let name = ""

        for(let i in this.props.datasets){
            console.log(i)
            if(this.props.datasets[i].id === this.props.selectedDataset){

                name = this.props.datasets[i].title
            }
        }

        return name
    }

    render() {
        const {t} = this.props;

        return (
            <div className="pdf-container">
                <h1>{this.getTitle()}</h1>
                <a href={this.getPDF()} download>Click to download</a> &nbsp;
                <button className={"btn btn-primary"} onClick={this.docviewer}> Document Viewer</button>
                <br/>
                <br/>
                <PDFViewer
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
                        url: this.getPDF()
                      //  url:"https://arxiv.org/pdf/2010.14584.pdf"

                    }}
                    hideZoom={true}
                />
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

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(viewPDF));