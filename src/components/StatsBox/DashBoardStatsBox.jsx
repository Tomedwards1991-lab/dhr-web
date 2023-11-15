import React from "react";
import {withTranslation} from "react-i18next";
import {connect} from "react-redux";
import {fetchDatasetStats} from "../../actions/dataset_actions";
import PropTypes from "prop-types";

class DashBoardStatsBox extends React.Component {
    state = {}

    Organisations;
    Datasets;
    Groups;

    componentDidMount() {
        fetchDatasetStats().then(r => {
        })
    }

    render() {

        const {t} = this.props;
        return (
            <div className="card" style={{"width": "630px", "textAlign": "center", "padding": "20px"}}>
                <h1> {t("wsr_statistics")}</h1>
                <br/>
                <div className="row">
                    <div className="col-4">
                        <h2> 14 </h2>
                        <h3>{t("mhhrs")} </h3>
                    </div>
                    <div className="col-4">
                        <h2> 16 </h2>
                        <h3> {t("dhrs")}</h3>
                    </div>
                    <div className="col-4">
                        <h2> 26 </h2>
                        <h3> {t("aprs")}</h3>
                    </div>
                    <div className="col-4">
                        <h2> 59 </h2>
                        <h3>{t("cprs")} </h3>
                    </div>
                    <div className="col-4">
                        <h2> 5 </h2>
                        <h3> {t("number_of_users")}</h3>
                    </div>
                    <div className="col-4">
                        <h2> 30 </h2>
                        <h3> {t("document_downloads_this_week")}</h3>
                    </div>
                    <div className="col-4">
                        <h2>
                            <div style={{"text-decoration": "underline"}}>
                                <div style={{"font-weight": "200", fontSize: "16px"}}>Basildon-2015-Anne.pdf</div>
                            </div>
                        </h2>
                        <h3>{t("most_popular_document")} </h3>
                    </div>
                    <div className="col-4">
                        <h2>
                            <div style={{"text-decoration": "underline"}}>
                                <div style={{"font-weight": "200", fontSize: "16px"}}>Barking-and-Dagenham-2013-AA.pdf
                                </div>
                            </div>
                        </h2>
                        <h3>{t("most_recent_document")} </h3>

                    </div>
                    <div className="col-4">
                        <h2> 2006 - 2021 </h2>
                        <h3> {t("years_covered")}</h3>
                    </div>
                </div>
            </div>
        )
    }
}

function mapStateToProps(state) {
    return {
        stats: state.stats,
    }
}

const matchDispatchToProps = {}

DashBoardStatsBox.propTypes = {
    stats: PropTypes.any
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DashBoardStatsBox));