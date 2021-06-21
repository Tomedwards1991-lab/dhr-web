import React, {useState} from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import {$$} from "../../helpers/translationHelper";
import styled from "styled-components";

export default function AuthPage() {

    const Styles = styled.div`
      .Login {
        padding: 60px 0;
      }

      .Login form {
        margin: 0 auto;
        max-width: 320px;
      }
    `;

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function validateForm() {
        return email.length > 0 && password.length > 0;
    }

    function handleSubmit(event) {
        event.preventDefault();
    }

    function checkEmailIsValid() {

        let re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

        return re.test(email);

    }

    function handleLogin () {
        if( validateForm() && checkEmailIsValid()){
            window.location.href = "/";
        }
    }

    return (
        <Styles>
            <div className="Login card">
                <Form onSubmit={handleSubmit}>
                    <h2 style={{"textAlign" : "center"}}>{$$("login")}</h2>
                    <Form.Group size="lg" controlId="email">
                        <Form.Label>{$$("email")}</Form.Label>
                        <Form.Control
                            autoFocus
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </Form.Group>
                    <Form.Group size="lg" controlId="password">
                        <Form.Label>{$$("password")}</Form.Label>
                        <Form.Control
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </Form.Group>
                    <Button block size="lg" type="submit"  onClick={ handleLogin }>
                        {$$("login")}
                    </Button>
                </Form>
            </div>
        </Styles>
    );
}
