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

        const data = [




            {key: 'af', value: 'Police contact', count: 5 },
            {key: 'sq', value: 'Aggression', count: 5 },
            {key: 'ar', value: 'Child Safeguarding', count: 5 },
            {key: 'hy', value: 'Mental Health Issues', count: 5 },
            {key: 'eu', value: 'Substance Misuse', count: 5 },
            {key: 'aa', value: 'Failures and Missed Opportunities', count: 5 },
            {key: 'ab', value: 'File Reports, Assessments, etc', count: 5 },
            {key: 'ac', value: 'Perpetrator', count: 5 },
            {key: 'ad', value: 'Health Practicioners', count: 5 },
            {key: 'az', value: 'Substance Misuse', count: 5 },
            {key: 'ag', value: 'Domestic Violence', count: 5 },
            {key: 'ah', value: 'Safeguarding', count: 5 },
            {key: 'aj', value: 'Offending History', count: 5 },
            {key: 'ak', value: 'Social Services', count: 5 },
            {key: 'al', value: 'Educational Institutions', count: 5 },
            {key: 'am', value: 'Review Subject', count: 5 },
            {key: 'an', value: 'Vulnerabilities', count: 5 },
            {key: 'ao', value: 'Housing Concerns', count: 5 },
            {key: 'ap', value: 'Breakdown in Family Relationships', count: 5 },
            {key: 'aq', value: 'Financial Issues', count: 5 },
            {key: 'ay', value: 'Victim Support', count: 5 },
            {key: 'as', value: 'CAMHS', count: 5 },
            {key: 'at', value: 'Alcohol Misuse', count: 5 }
        ]

        return (
            <div  className="Login card" style={{"width" : "1000px", "textAlign": "center", "padding":"20px"}}>
                <h1>  {t("theme_tag_cloud")}</h1>
                <TagCloud
                    minSize={12}
                    maxSize={35}
                    tags={data}
                    onClick={tag =>  this.tagSelected(tag)}
                />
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

