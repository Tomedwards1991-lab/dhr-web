import React from "react";
import {LanguageSelector} from "../LanguageSelector/LanguageSelector";
import CardiffUniLogo from "../../resources/CardiffUniversityLogo.png"
import WelshGov from "../../resources/Welsh_Government.png"
import NISBLogo from "../../resources/NISBLogoWhite.png"
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import PropTypes from "prop-types";

const VERSION = process.env.REACT_APP_VERSION


class Footer extends React.Component {

    render() {
        return (
            <div className="footer" style={{display: this.props.fullscreen.isFullScreen ? "none" : ""}}>
                <img style={{"marginRight": "10px"}}
                     width="90px"
                     height="70px"
                     src={WelshGov}
                     alt="Cardiff University"/>
                <img style={{"marginRight": "10px"}}
                     width="70px"
                     height="70px"
                     src={CardiffUniLogo}
                     alt="Cardiff University"/>
                <img width="200px"
                     height="70px"
                     src={NISBLogo}
                     alt="NISB"/>
                <span className={"ml-2"} style={{color: "#FFF"}}>Version : {VERSION}</span>
                <LanguageSelector/>
            </div>
        )
    }
}


function mapStateToProps(state) {
    return {
        fullscreen: state.fullScreen
    }
}

const matchDispatchToProps = {}

Footer.propTypes = {
    fullscreen: PropTypes.object,
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(Footer));
