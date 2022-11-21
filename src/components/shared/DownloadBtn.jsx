import React from "react";
import {withTranslation} from "react-i18next";
import {connect} from "react-redux";
import {getFile} from "../../actions/dataset_actions";


class DownloadBtn extends React.Component {
    state = {
    }

    render(){

        const { t } = this.props;
        return (
            <a
                style = {{"text-decoration": "underline", "color": "#0d6efd"}}
                onClick={() => {
                getFile(this.props.fileName, this.props.saveName)
            }}> Click to download
            </a>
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

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DownloadBtn));