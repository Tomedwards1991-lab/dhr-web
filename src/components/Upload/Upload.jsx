import React from "react";
import {withTranslation} from "react-i18next";
import {connect} from "react-redux";
import {Progress} from 'reactstrap';
import axios from "axios";
import {UPLOAD_FILE} from "../../constants/api_paths";
import PropTypes from "prop-types";


class Upload extends React.Component {
    state = {
        selectedFile : null,
        loaded: 0
    }

    checkMimeType = (event) => {
        let files = event.target.files
        let err = []

        const types = ['application/pdf']

        for (let x = 0; x < files.length; x++) {
            if (types.every(type => files[x].type !== type)) {
                err[x] = files[x].type + ' is not a supported format\n';
            }
        }
        for (let z = 0; z < err.length; z++) {
            event.target.value = null
        }
        return true;
    }

    maxSelectFile = (event) => {
        let files = event.target.files
        if (files.length > 3) {
            event.target.value = null
            return false;
        }
        return true;
    }

    checkFileSize = (event) => {
        let files = event.target.files
        let size = 2000000
        let err = [];
        for (let x = 0; x < files.length; x++) {
            if (files[x].size > size) {
                err[x] = files[x].type + 'is too large, please pick a smaller file\n';
            }
        }

        for (let z = 0; z < err.length; z++) {
            event.target.value = null
        }
        return true;
    }

    onChangeHandler = event => {
        let files = event.target.files
        if (this.maxSelectFile(event) && this.checkMimeType(event) && this.checkFileSize(event)) {
            this.setState({
                selectedFile: files,
                loaded: 0
            })
        }
    }


    onClickHandler = () => {
        const data = new FormData()
        for (let x = 0; x < this.state.selectedFile.length; x++) {
            data.append('file', this.state.selectedFile[x])
        }

        this.props.setFileName(this.state.selectedFile[0])

        data.append('username', this.props.userName);


        axios.post(UPLOAD_FILE, data, {
            onUploadProgress: ProgressEvent => {
                this.setState({
                    loaded: (ProgressEvent.loaded / ProgressEvent.total * 100),
                })
            },
        })
            .then(res => {
                console.log(res.data.result)
                this.props.fileUploadComplete(res.data.result)
            })
    }

    render(){

        const { t } = this.props;
        return (
            <div className="container">
                <div className="row">
                    <div className="offset-md-3 col-md-6">
                        <div className="form-group files">
                            <label>{t("upload")}</label>
                            <input type="file" className="form-control" multiple onChange={this.onChangeHandler}/>
                        </div>
                        <div className="form-group">
                            <Progress max="100" color="success"
                                      value={this.state.loaded}>{Math.round(this.state.loaded, 2)}%</Progress>

                        </div>

                        <button type="button" className="btn btn-success btn-block"
                                onClick={this.onClickHandler}>Upload
                        </button>

                    </div>
                </div>
            </div>
        )
    }
}

function mapStateToProps(state){
    return {
        userName: state.auth.data.userName
    }
}

const matchDispatchToProps = {
}

Upload.propTypes = {
    userName: PropTypes.string
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(Upload));