import React from "react";
import styled from "styled-components";
import {LanguageSelector} from "../LanguageSelector/LanguageSelector";
import CardiffUniLogo from "../../resources/CardiffUniversityLogo.png"
import NISBLogo from "../../resources/NISBLogoWhite.png"

const Styles = styled.div`
  .footer{
    margin-top: 1rem;
    padding: 1rem;
    background: linear-gradient(90deg, rgba(233,78,27,1) 35%, rgba(155,25,32,1) 100%);
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
  }
`;


const Footer = () => (
    <Styles>
        <div className="footer">
            <img width="70px" height="70px" src={CardiffUniLogo} alt="Cardiff University" />
            <img width="200px" height="70px" src={NISBLogo} alt="NISB" />
            <LanguageSelector />
        </div>
    </Styles>
);

export default Footer;