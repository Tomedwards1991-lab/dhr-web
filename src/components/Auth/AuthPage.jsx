import React from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import {login} from "../../actions/auth_actions";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import {Routes} from "../../constants/routes";
import history from '../../helpers/history';
import md5 from "md5";
import PropTypes from "prop-types";


class AuthPage extends React.Component {
    state = {
        "email": "",
        "password": ""
    }

    setEmail = (e, InvalidMessage) => {
        let re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        if (!re.test(e.target.value) || e.target.value === "") {
            e.target.setCustomValidity(InvalidMessage);
        }

        this.setState({
            "email": e.target.value
        })
    }

    setPassword = (e) => {
        this.setState({
            "password": e
        })
    }

    validateForm = () => {
        return this.state.email.length > 0 && this.state.password.length > 0;
    }

    handleSubmit = (event) => {
        event.stopPropagation();
        event.preventDefault();
    }

    checkEmailIsValid() {
        let re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(this.state.email);
    }

    handleLogin = () => {
        if (this.validateForm() && this.checkEmailIsValid()) {
            login(this.state.email.toLowerCase(), md5(this.state.password)).then(() => {
                history.push(Routes.DASHBOARD)
            })
        }
    }

    render() {
        const {t} = this.props;
        return (
            <div className="login card">
                <Form onSubmit={this.handleSubmit}>
                    <h2 style={{"textAlign": "center"}}>{t("login")}</h2>
                    <Form.Group size="lg"
                                controlId="email">
                        <Form.Label>{t("email")}</Form.Label>
                        <Form.Control
                            autoFocus
                            type="email"
                            value={this.state.email}
                            onChange={(e) => this.setEmail(e, t("enter_email"))}
                        />
                    </Form.Group>
                    <Form.Group size="lg"
                                controlId="password">
                        <Form.Label>{t("password")}</Form.Label>
                        <Form.Control
                            type="password"
                            value={this.state.password}
                            onChange={(e) => this.setPassword(e.target.value)}
                        />
                    </Form.Group>
                    <br/>
                    <div style={{textAlign:"center"}}>
                        <Button block size="lg"
                                type="submit"
                                style={{"textAlign": "center"}}
                                onClick={this.handleLogin}>
                            {t("login")}
                        </Button>
                    </div>
                    <br/>
                    <br/>
                    {this.state.email === "" && this.props.auth.data !== undefined && this.props.auth.data.login === "LOGIN_ERROR" &&
                        <h6 style={{textAlign: "center"}}
                            className={"text-danger"}> {t("login_failed")} </h6>}
                </Form>
            </div>
        );
    }
}

function mapStateToProps(state) {
    return {
        auth: state.auth
    }
}

const matchDispatchToProps = {}


AuthPage.propTypes = {
    auth: PropTypes.any
}
export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(AuthPage));
