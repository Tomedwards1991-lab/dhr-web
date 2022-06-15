import React from "react";
import DashboardTagCloud from "../TagCloud/DashboardTagCloud";
import DashBoardStatsBox from "../StatsBox/DashBoardStatsBox";
import DashBoardSearch from "../Search/DashBoardSearch";
import DocumentViewer from "../DocumentViewer/DocumentViewer";
import ThemeTagCloudPassages from "../TagCloud/ThemeTagCloudPassages";
import ThemeTagCloudDocuments from "../TagCloud/ThemeTagCloudDocuments";

export const Dashboard = () => {
    return (
        <>
            <DashBoardSearch/>
            <div className="row"
                 style={{"display": "flex", "justifyContent":"center"}}>
                <div style={{"marginRight":"20px", "width": "630px"}}>
                <DashBoardStatsBox />
                </div>
                <div style={{"marginRight":"20px", "width": "400px"}}>
                    <DashboardTagCloud/>
                </div>
                <div style={{"marginRight":"20px", "width": "1020px", "height" : "600px", "overflow" : "scroll"}}>
                    <ThemeTagCloudPassages/>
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