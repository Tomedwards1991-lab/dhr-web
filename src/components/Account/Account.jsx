import React from "react";
import {logout, deleteUser} from "../../actions/auth_actions";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import Upload from "../Upload/Upload";
import {getFile} from "../../actions/dataset_actions";

class Account extends React.Component {
    deleteAndLogout = () => {
        deleteUser(this.props.user).then(() => {
            logout().then(() => {
                window.location.reload()
            })
        })
    }

    render() {
        const {t} = this.props;

        return (
            <div className="card" style={{"width": "100%", "textAlign": "center", "padding": "20px"}}>
                <h1> {t("account")}</h1>
                <br/>
                <p> {t("remove_account")} &nbsp; &nbsp; &nbsp;
                    <button style={{width: "10rem"}} className="btn btn-primary btn-block "
                            onClick={this.deleteAndLogout}> {t("delete")}</button>
                </p>
                <br/>
                <br/>

                <Upload/>

                <br/>
                <br/>

                <button style={{width: "10rem"}} className="btn btn-primary btn-block " onClick={() => {
                    getFile("edwardsaicardiffacuk12022-11-19_223003.301217", "pdgfile")
                }}> DOWNLOAD
                </button>
            </div>
        )
    }
}

function mapStateToProps(state) {
    return {
        user: state.auth.data.userName
    }
}

const matchDispatchToProps = {}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(Account));