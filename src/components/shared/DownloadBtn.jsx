import React from "react";
import {withTranslation} from "react-i18next";
import {connect} from "react-redux";
import {getFile} from "../../actions/dataset_actions";
import {userRoleUtil} from "../../utils/userRoleUtil";


class DownloadBtn extends React.Component {
    state = {
    }

    render(){

        const { t } = this.props;
        return (
            <>
                {userRoleUtil.isSuper(this.props.userRole) && <span
                    style = {{textDecoration: "underline", "cursor":"pointer", "color": "#0d6efd"}}
                    onClick={() => {
                    getFile(this.props.fileName, this.props.saveName)
                }}>
                    {t("download")}
                </span>}
            </>
        )
    }
}

function mapStateToProps(state){
    return {
        userRole: state.auth.data.userRole,
        userName: state.auth.data.userName
    }
}

const matchDispatchToProps = {
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DownloadBtn));