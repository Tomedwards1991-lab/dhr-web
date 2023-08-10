import React from "react";
import {withTranslation} from "react-i18next";
import {connect} from "react-redux";
import {fetchDatasetStats} from "../../actions/dataset_actions";
import PropTypes from "prop-types";

class DashBoardStatsBox extends React.Component {
    state = {

    }

    Organisations;
    Datasets;
    Groups;

    componentDidMount() {
        fetchDatasetStats().then(r => {})
    }

    render(){

        const { t } = this.props;
        return (
            <div  className="card" style={{"width" : "630px", "textAlign": "center", "padding":"20px"}}>
                <h1> {t("wsr_statistics")}</h1>
                <br/>
                <div className="row">
                    <div className="col-4">
                        <h2> {this.props.stats.data.Datasets} </h2>
                        <h3>{t("datasets")} </h3>
                    </div>
                    <div className="col-4">
                        <h2> {this.props.stats.data.Organisations} </h2>
                        <h3> {t("organisations")}</h3>
                    </div>
                    <div className="col-4">
                        <h2> {this.props.stats.data.Groups} </h2>
                        <h3> {t("groups")}</h3>
                    </div>
                </div>
            </div>
        )
    }
}

function mapStateToProps(state){
    return {
        stats: state.stats,
    }
}

const matchDispatchToProps = {
}

DashBoardStatsBox.propTypes = {
    stats: PropTypes.any
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DashBoardStatsBox));