import React from "react";
import {Nav, Navbar} from "react-bootstrap";
import styled from "styled-components";
import {LanguageSelector} from "../LanguageSelector/LanguageSelector";

import {$$} from "../../helpers/translationHelper";

const Styles = styled.div`
    .navbar{
        background-color: #222;
    } 
  
      .navbar-brand, .navbar-collapse, .navbar-nav .nav-link {
        color: #bbb;
        
        &:hover{
          color: #FFF;
        }
      }
`;

export const NavigationBar =(props) => {
    return (
        <Styles>
            <Navbar expand="lg">
                <Navbar.Brand href="/"> WSR </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar"/>
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ml-auto">
                        <Nav.Item>
                            <Nav.Link href="/">{$$("dashboard")}</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link href="/data-sets">{$$("datasets")}</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link href="/organisations">{$$("organisations")}</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link href="/groups">{$$("groups")}</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link href="/about">{$$("about")}</Nav.Link>
                        </Nav.Item>
                        <LanguageSelector/>
                    </Nav>
                </Navbar.Collapse>
            </Navbar>
        </Styles>
    )
}