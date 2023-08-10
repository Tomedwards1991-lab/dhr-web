import React from "react";
import {$$} from "../../helpers/translationHelper";
import i18n from "i18next";
import PropTypes from "prop-types";

export const LanguageSelector = () => {
    const languages = [
        {
            code: "en",
            name: $$("english"),
            country_code: 'gb'
        },
        {
            code: "cy",
            name: $$("welsh"),
            country_code: 'gb-wls'
        }
    ]

    return (
        <div className="dropdown"
             style={{ "position": "absolute", "right" : "0px", "top": "30px", "paddingRight": "80px", "marginLeft": "20px"}}>
            <button className="btn dropdown-toggle"
                    type="button"
                    id ="dropdownMenuButton1"
                    style={{"color": "#000000", "backgroundColor": "#FFFFFF"}}
                    data-bs-toggle = "dropdown"
                    aria-expanded="false">{$$("language")} </button>
            <ul className="dropdown-menu"
                aria-labelledby="dropdownMenuButton1">
                {languages.map(({code, name, country_code}) => (
                    <li key={country_code}>
                        <button className="dropdown-item"
                                onClick={() => i18n.changeLanguage(code)}>
                            <span className={`flag-icon flag-icon-${country_code} mx-2`} />
                            {name}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

LanguageSelector.propTypes = {
}