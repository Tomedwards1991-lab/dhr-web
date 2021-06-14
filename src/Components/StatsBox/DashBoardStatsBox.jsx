import React from "react";
import {$$} from "../../Helpers/translationHelper";

const data = {
 "datasets": Math.floor(Math.random() * 100),
 "organisations": Math.floor(Math.random() * 100),
 "groups": Math.floor(Math.random() * 100)
}


export const DashBoardStatsBox = () => {
    return (
        <div  className="Login card" style={{"width" : "630px", "textAlign": "center", "padding":"20px"}}>
            <h1> {$$("wsr_statistics")}</h1>

            <br/>

            <div className="row">
                <div className="col-4">
                    <h2> {data.datasets} </h2>
                    <h3> {$$("datasets")}</h3>
                </div>
                <div className="col-4">
                    <h2> {data.organisations} </h2>
                    <h3> {$$("organisations")}</h3>
                </div>
                <div className="col-4">
                    <h2> {data.groups} </h2>
                    <h3> {$$("groups")}</h3>
                </div>
            </div>
        </div>
    )
}