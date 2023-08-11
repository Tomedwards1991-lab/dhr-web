import React from "react";
import DashboardTagCloud from "../TagCloud/DashboardTagCloud";
import DashBoardStatsBox from "../StatsBox/DashBoardStatsBox";
import DashBoardSearch from "../Search/DashBoardSearch";
import ThemeTagCloudDocuments from "../TagCloud/ThemeTagCloudDocuments";
import PropTypes from "prop-types";

export const Dashboard = () => {
    return (
        <>
             <div className="row"
                 style={{"display": "flex", "justifyContent":"center"}}>
                <div style={{"marginRight":"20px", "width": "630px"}}>
                <DashBoardStatsBox />
                </div>
                <div style={{"marginRight":"20px", "width": "400px"}}>
                    <DashboardTagCloud/>
                </div>
                <div style={{"marginRight":"20px", "width": "1020px", "height" : "1020px", "overflow" : "scroll"}}>
                    <ThemeTagCloudDocuments/>
                </div>

                <div style={{ "height" : "100px"}}>
                </div>
            </div>
        </>
    )
}

Dashboard.propTypes = {
}