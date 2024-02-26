import React from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import {login, register} from "../../actions/auth_actions";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import {Routes} from "../../constants/routes";
import history from '../../helpers/history';
import md5 from "md5";
import axios from "axios";
import {GET_SERVER_VERSION} from "../../constants/api_paths";
import PropTypes from "prop-types";


const VERSION = process.env.REACT_APP_VERSION


class Register extends React.Component {
    state = {
        email: "",
        password: "",
        passwordConfirmation: "",
        passwordMismatch: false,
        serverVersion: "0"
    }

    componentDidMount() {
        this.getServerVersion()
    }

    getServerVersion = () => {
        axios.get(GET_SERVER_VERSION)
            .then(response => {
                this.setState({
                    serverVersion : response.data.result
                })
            })

    }

    setEmail = (e, InvalidMessage) => {
        e.target.setCustomValidity(InvalidMessage);

        this.setState({
            "email": e.target.value
        })
    }

    setPassword = (e) => {
        this.setState({
            "password": e
        })
    }

    setPasswordConfirmation = (e) => {
        this.setState({
            "passwordConfirmation": e
        })
    }

    validateForm = () => {
        if (this.state.password !== this.state.passwordConfirmation) {
            this.setState({
                passwordMismatch: true
            })
            return false
        }
        this.setState({
            passwordMismatch: false
        })

        return this.state.email.length > 0 && this.state.password.length > 0;
    }

    handleSubmit = (event) => {
        event.preventDefault();
    }

    checkEmailIsValid() {
        let re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(this.state.email);
    }

    handleRegister = () => {
        if (this.validateForm() && this.checkEmailIsValid()) {
            register(this.state.email.toLowerCase(), md5(this.state.password)).then(() => {
                login(this.state.email.toLowerCase(), md5(this.state.password)).then(() => {
                    history.push(Routes.DASHBOARD)
                })
            })
        }
    }

    render() {
        const {t} = this.props;
        return (
            <div className="login card">
                <Form onSubmit={this.handleSubmit}>
                    <h2 style={{"textAlign": "center"}}>{t("register")}</h2>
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
                    <Form.Group size="lg"
                                controlId="password">
                        <Form.Label>{t("confirm-password")}</Form.Label>
                        <Form.Control
                            type="password"
                            value={this.state.passwordConfirmation}
                            onChange={(e) => this.setPasswordConfirmation(e.target.value)}
                        />
                    </Form.Group>
                    <br/>
                    <Button block size="lg"
                            type="submit"
                            onClick={this.handleRegister}>
                        {t("register")}
                    </Button>

                    <br/>
                    <br/>
                    {this.state.passwordMismatch &&
                        <h6 style={{textAlign: "center"}}
                            className={"text-danger"}> {t("passwords-mismatch")} </h6>}
                </Form>

                <span style={{"textAlign": "center"}}>  App version: {VERSION} </span>
                <span style={{"textAlign": "center"}}>  Server version: {this.state.serverVersion} </span>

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

Register.propTypes = {
    auth: PropTypes.any
}
export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(Register));
