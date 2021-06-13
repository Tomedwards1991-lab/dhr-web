import React from "react";
import {Nav, Navbar} from "react-bootstrap";
import styled from "styled-components";
import WSRLogo from "../../Resources/WSRLogo.svg";
import {$$} from "../../Helpers/translationHelper";

const Styles = styled.div`
    .navbar{
        background-color: #7D0F06;
    } 
  
      .navbar-brand, .navbar-collapse, .navbar-nav .nav-link {
        color: #FFF;
        
        &:hover{
          color: #BBB;
        }
      }
`;

export const NavigationBar =(props) => {
    return (
        <Styles>
            <Navbar expand="lg">
                <Navbar.Brand href="/">
                    <img width="250px" height="70px" src={WSRLogo} alt="WSR" />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar"/>
                <Navbar.Collapse id="basic-navbar-nav">
                    {window.location.pathname !== "/login"  && <Nav className="ml-auto">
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
                        <Nav.Item>
                            <Nav.Link href="/login">{$$("logout")}</Nav.Link>
                        </Nav.Item>
                    </Nav> }
                </Navbar.Collapse>
            </Navbar>
        </Styles>
    )
}