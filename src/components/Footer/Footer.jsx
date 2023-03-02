import React from "react";
import {LanguageSelector} from "../LanguageSelector/LanguageSelector";
import CardiffUniLogo from "../../resources/CardiffUniversityLogo.png"
import WelshGov from "../../resources/Welsh_Government.svg"
import NISBLogo from "../../resources/NISBLogoWhite.png"

const VERSION = process.env.REACT_APP_VERSION


const Footer = () => (
    <div className="footer">
        <img style={{"marginRight":"10px"}}
             width="90px"
             height="70px"
             src={WelshGov}
             alt="Welsh Government" />
        <img style={{"marginRight":"10px"}}
             width="70px"
             height="70px"
             src={CardiffUniLogo}
             alt="Cardiff University" />
        <img width="200px"
             height="70px"
             src={NISBLogo}
             alt="NISB" />
        <span className={"ml-2"} style={{color:"#FFF"}}>Version : {VERSION}</span>
        <LanguageSelector />
    </div>
);

export default Footer;