import { TagCloud } from 'react-tagcloud'
import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import {setThemeSearchTerm} from "../../actions/search_actions";
import history from "../../helpers/history";
import {Routes} from "../../constants/routes";
import PropTypes from "prop-types";

class ThemeTagCloudDocuments extends React.Component {

    tagSelected = (tag) => {

        let fields = {themes: [tag.key], validLanguagesField: true}

        setThemeSearchTerm(fields).then(r =>

            history.push({pathname:Routes.SEARCH, state:{
                    tab: 2
                }})
            )
    }

    render() {
        const {t} = this.props;



        return (
            <div  className="login card" style={{"width" : "1000px", "textAlign": "center", "padding":"20px"}}>

            </div>
        )
    }
}



function mapStateToProps(state) {
    return {
        selectedDatasetFiles: state.datasetFiles.data,
        datasets: state.datasets.data,
        selectedDataset: state.selectedDataset.data
    }
}

const matchDispatchToProps = {}

ThemeTagCloudDocuments.propTypes = {
    selectedDatasetFiles: PropTypes.any,
    datasets: PropTypes.any,
    selectedDataset: PropTypes.any,
}
export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(ThemeTagCloudDocuments));

