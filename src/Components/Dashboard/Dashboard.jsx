import React from "react";
import {$$} from "../../Helpers/translationHelper";
import {DashboardTagCloud} from "../TagCloud/DashboardTagCloud";
import {DashBoardStatsBox} from "../StatsBox/DashBoardStatsBox";

export const Dashboard = () => {
    return (
        <div className="row" style={{"display": "flex", "justifyContent":"center"}}>
            <div style={{"marginRight":"20px", "width": "630px"}}>
            <DashBoardStatsBox />
            </div>
            <div style={{"marginRight":"20px", "width": "400px"}}>
                <DashboardTagCloud/>
            </div>
        </div>
    )
}