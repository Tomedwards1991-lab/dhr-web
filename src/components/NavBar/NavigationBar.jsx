import React from "react";
import {Nav, Navbar} from "react-bootstrap";
import WSRLogo from "../../resources/WSR-Logo.png";
import {Routes as ROUTES, Routes} from "../../constants/routes";
import {withRouter} from "react-router-dom";
import {withTranslation} from "react-i18next";
import history from '../../helpers/history';
import {logout} from "../../actions/auth_actions";
import PropTypes from "prop-types";


class NavigationBar extends React.Component {

    noNavBar = () => {
        switch (window.location.pathname) {
            case ROUTES.LOGIN:
                return false
            case ROUTES.REGISTER:
                return false
            default:
                return true
        }
    }

    render() {
        const {t} = this.props;
        return (
            <Navbar expand="lg" style={{display: this.props.fullscreen.isFullScreen ? "none" : ""}}>
                <Navbar.Brand onClick={() => {
                    history.push(Routes.DASHBOARD)
                }}>
                    <img width="250px" onClick={() => {
                        history.push(Routes.DASHBOARD)
                    }} height="70px" src={WSRLogo} alt="WSR"/>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar"/>
                <Navbar.Collapse id="basic-navbar-nav">
                    {this.noNavBar() &&
                        <Nav className="ml-auto">
                            <Nav.Item>
                                <Nav.Link onClick={() => {
                                    history.push(Routes.DASHBOARD)
                                }}>{t("dashboard")} </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link onClick={() => {
                                    history.push(Routes.SEARCH)
                                }}>{t("search")} </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link onClick={() => {
                                    history.push(Routes.RECOMMENDATIONS)
                                }}>{t("recommendations")} </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link onClick={() => {
                                    history.push(Routes.DATA_SETS)
                                }}>{t("datasets")} </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link onClick={() => {
                                    history.push(Routes.ORGANISATIONS)
                                }}>{t("organisations")} </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link onClick={() => {
                                    history.push(Routes.GROUPS)
                                }}>{t("groups")} </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link onClick={() => {
                                    history.push(Routes.ABOUT)
                                }}>{t("about")} </Nav.Link>
                            </Nav.Item>
                            {// DISABLED pending approval from WSR dev team
                            false && <Nav.Item>
                                <Nav.Link onClick={() => {
                                    history.push(Routes.ACCOUNT)
                                }}>{t("account")} </Nav.Link>
                            </Nav.Item>}
                            <Nav.Item>
                                <Nav.Link onClick={() => {
                                    logout().then(() => {
                                        window.location.reload();
                                    });
                                }}>{t("logout")}</Nav.Link>
                            </Nav.Item>
                        </Nav>}
                </Navbar.Collapse>
            </Navbar>
        )
    }
}

NavigationBar.propTypes = {
}


export default withRouter(withTranslation()(NavigationBar));