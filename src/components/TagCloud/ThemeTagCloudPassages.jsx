import { TagCloud } from 'react-tagcloud'
import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import PropTypes from "prop-types";

class ThemeTagCloudPassages extends React.Component {

    tagSelected = (tag) => {
        alert(tag.value)
    }

    render() {
        const {t} = this.props;

        const data = [
            { value: 'Reflections', count : 341},
            { value: 'Failures or Missed Opportunities', count : 98},
            { value: 'Failure to effectively share information between agencies', count : 33},
            { value: 'Indicative Behaviour', count : 506},
            { value: 'Domestic Violence', count : 104},
            { value: 'Extent of abuse not understood', count : 43},
            { value: 'Reports, Assessments and Conferences', count : 116},
            { value: 'Indicative Circumstances', count : 201},
            { value: 'Perp', count : 5},
            { value: 'NFA, Homelessness or Constantly changing Address', count : 11},
            { value: 'Failure to appropriately understand risk', count : 98},
            { value: 'Aggression', count : 98},
            { value: 'Perp', count : 48},
            { value: 'Mental Health Issues', count : 134},
            { value: 'Perp', count : 43},
            { value: 'Failure to conduct relevant reports', count : 36},
            { value: 'Not providing resources or otherwise acting in a timely manner', count : 38},
            { value: 'Failure to Understand risk to Children', count : 34},
            { value: 'Family or Family Members known to agencies prior to incident', count : 8},
            { value: 'Police Contact (top level)', count : 164},
            { value: 'Police Contact (child level)', count : 137},
            { value: 'Weapons', count : 25},
            { value: 'Inappropriate use of, action of or referral to MH services', count : 14},
            { value: 'Victim', count : 55},
            { value: 'Victim Support or DV orgs', count : 11},
            { value: 'Contact with Third sector orgs', count : 20},
            { value: 'Drug and Alcohol Misuse orgs', count : 5},
            { value: 'Contact with councils or LAs', count : 8},
            { value: 'Health Practicioners', count : 99},
            { value: 'Victim Contact with GPs', count : 71},
            { value: 'Substance Misuse', count : 165},
            { value: 'Victim', count : 36},
            { value: 'Victim', count : 36},
            { value: 'Perp', count : 5},
            { value: 'Quality of Relationship', count : 34},
            { value: 'Victim', count : 8},
            { value: 'Contact with or admission to Hospital (Psychiatric or Otherwise)', count : 51},
            { value: 'Contact with CMHT or Outpatients', count : 46},
            { value: 'Contact with CPNs', count : 16},
            { value: 'Relationship with Children', count : 28},
            { value: 'Agencies recognising DV habits', count : 11},
            { value: 'Perp', count : 50},
            { value: 'Child Safeguarding', count : 32},
            { value: 'Children engaging in Criminality', count : 2},
            { value: 'Gambling', count : 1},
            { value: 'Debt or Financial Exploitation', count : 25},
            { value: 'Serious Threats to Life', count : 22},
            { value: 'Drug Misuse', count : 72},
            { value: 'Controlling Behaviour', count : 67},
            { value: 'Coercion', count : 12},
            { value: 'Bereavement', count : 10},
            { value: 'Previous attempts to kill', count : 8},
            { value: 'Perp Contact with GPs', count : 65},
            { value: 'Referrals', count : 5},
            { value: 'Referrals to Hospital', count : 4},
            { value: 'Suicidal Ideation', count : 30},
            { value: 'Stalking', count : 11},
            { value: 'Perp', count : 35},
            { value: 'Offending', count : 95},
            { value: 'Offence Against the Property', count : 14},
            { value: 'Offence against the Person', count : 30},
            { value: 'Perp', count : 35},
            { value: 'Children exhibiting similar behaviours to parents', count : 2},
            { value: 'Relationship with Parent(s)', count : 19},
            { value: 'Harrassment', count : 20},
            { value: 'Perp', count : 17},
            { value: 'Attempts to escape DV relationship', count : 12},
            { value: 'Family Structure', count : 34},
            { value: 'Drug related crimes', count : 8},
            { value: 'Fraud or Kindred Offences', count : 3},
            { value: 'Lying to Health Practicioners', count : 15},
            { value: 'Lying', count : 17},
            { value: 'Mental Health Agencies', count : 9},
            { value: 'Perp', count : 34},
            { value: 'Overdoses', count : 21},
            { value: 'Self Inflicted Harm', count : 5},
            { value: 'Failure to Engage', count : 17},
            { value: 'Sexual Health Services', count : 2},
            { value: 'Sex Work', count : 4},
            { value: 'Victim', count : 6},
            { value: 'Children', count : 4},
            { value: 'Educational Institutions', count : 16},
            { value: 'Children', count : 2},
            { value: 'Victim', count : 17},
            { value: 'Contact with Social Care', count : 2},
            { value: 'Incidents resulting in NFA', count : 9},
            { value: 'Public Order Offences', count : 12},
            { value: 'Relationship Breakdown', count : 15},
            { value: 'Assault on a Police Officer', count : 4},
            { value: 'Arson or threat thereof', count : 11},
            { value: 'Seperation following Marriage', count : 4},
            { value: 'Victim', count : 1},
            { value: 'Victim', count : 7},
            { value: 'Theft and Kindred Offences', count : 15},
            { value: 'Other', count : 1},
            { value: 'Dangerous Driving or DUI', count : 7},
            { value: 'Possession of Weapons', count : 6},
            { value: 'Emotional Abuse', count : 3},
            { value: 'Victim', count : 1},
            { value: 'Manslaughter', count : 1},
            { value: 'Victim', count : 2}
        ]

        return (
            <div  className="login card" style={{"width" : "1000px", "textAlign": "center", "padding":"20px"}}>
                <h1>  {t("theme_tag_cloud_passages")}</h1>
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


ThemeTagCloudPassages.propTypes = {
    selectedDatasetFiles: PropTypes.any,
    datasets: PropTypes.any,
    selectedDataset: PropTypes.any,
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(ThemeTagCloudPassages));

