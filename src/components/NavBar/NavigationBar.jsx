import React from "react";
import {Nav, Navbar} from "react-bootstrap";
import styled from "styled-components";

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
                            <Nav.Link href="/">Dashboard</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link href="/data-sets">Datasets</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link href="/organisations">Organisations</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link href="/groups">Groups</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link href="/about">About</Nav.Link>
                        </Nav.Item>
                    </Nav>
                </Navbar.Collapse>
            </Navbar>
        </Styles>
    )
}