import { TagCloud } from 'react-tagcloud'
import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";

class ThemeTagCloudDocuments extends React.Component {

    tagSelected = (tag) => {
        alert(tag.value)
    }

    render() {
        const {t} = this.props;

        const data = [
            { value: 'Reflections', count : 25},
            { value: 'Failures or Missed Opportunities', count : 8},
            { value: 'Failure to effectively share information between agencies', count : 12},
            { value: 'Indicative Behaviour', count : 27},
            { value: 'Domestic Violence', count : 19},
            { value: 'Extent of abuse not understood', count : 11},
            { value: 'Reports, Assessments and Conferences', count : 19},
            { value: 'Indicative Circumstances', count : 25},
            { value: 'Perp', count : 2},
            { value: 'NFA, Homelessness or Constantly changing Address', count : 5},
            { value: 'Failure to appropriately understand risk', count : 17},
            { value: 'Aggression', count : 21},
            { value: 'Perp', count : 14},
            { value: 'Mental Health Issues', count : 17},
            { value: 'Perp', count : 10},
            { value: 'Failure to conduct relevant reports', count : 9},
            { value: 'Not providing resources or otherwise acting in a timely manner', count : 13},
            { value: 'Failure to Understand risk to Children', count : 6},
            { value: 'Family or Family Members known to agencies prior to incident', count : 6},
            { value: 'Police Contact (top level)', count : 23},
            { value: 'Police Contact (child level)', count : 21},
            { value: 'Weapons', count : 10},
            { value: 'Inappropriate use of, action of or referral to MH services', count : 5},
            { value: 'Victim', count : 13},
            { value: 'Victim Support or DV orgs', count : 4},
            { value: 'Contact with Third sector orgs', count : 8},
            { value: 'Drug and Alcohol Misuse orgs', count : 4},
            { value: 'Contact with councils or LAs', count : 3},
            { value: 'Health Practicioners', count : 9},
            { value: 'Victim Contact with GPs', count : 17},
            { value: 'Substance Misuse', count : 21},
            { value: 'Victim', count : 5},
            { value: 'Victim', count : 6},
            { value: 'Perp', count : 3},
            { value: 'Quality of Relationship', count : 15},
            { value: 'Victim', count : 3},
            { value: 'Contact with or admission to Hospital (Psychiatric or Otherwise)', count : 11},
            { value: 'Contact with CMHT or Outpatients', count : 5},
            { value: 'Contact with CPNs', count : 4},
            { value: 'Relationship with Children', count : 9},
            { value: 'Agencies recognising DV habits', count : 7},
            { value: 'Perp', count : 12},
            { value: 'Child Safeguarding', count : 8},
            { value: 'Children engaging in Criminality', count : 1},
            { value: 'Gambling', count : 1},
            { value: 'Debt or Financial Exploitation', count : 9},
            { value: 'Serious Threats to Life', count : 7},
            { value: 'Drug Misuse', count : 15},
            { value: 'Controlling Behaviour', count : 14},
            { value: 'Coercion', count : 6},
            { value: 'Bereavement', count : 3},
            { value: 'Previous attempts to kill', count : 4},
            { value: 'Perp Contact with GPs', count : 17},
            { value: 'Referrals', count : 2},
            { value: 'Referrals to Hospital', count : 2},
            { value: 'Suicidal Ideation', count : 7},
            { value: 'Stalking', count : 4},
            { value: 'Perp', count : 9},
            { value: 'Offending', count : 21},
            { value: 'Offence Against the Property', count : 6},
            { value: 'Offence against the Person', count : 15},
            { value: 'Perp', count : 11},
            { value: 'Children exhibiting similar behaviours to parents', count : 1},
            { value: 'Relationship with Parent(s)', count : 6},
            { value: 'Harrassment', count : 7},
            { value: 'Perp', count : 4},
            { value: 'Attempts to escape DV relationship', count : 6},
            { value: 'Family Structure', count : 17},
            { value: 'Drug related crimes', count : 5},
            { value: 'Fraud or Kindred Offences', count : 3},
            { value: 'Lying to Health Practicioners', count : 2},
            { value: 'Lying', count : 4},
            { value: 'Mental Health Agencies', count : 5},
            { value: 'Perp', count : 10},
            { value: 'Overdoses', count : 5},
            { value: 'Self Inflicted Harm', count : 2},
            { value: 'Failure to Engage', count : 5},
            { value: 'Sexual Health Services', count : 1},
            { value: 'Sex Work', count : 1},
            { value: 'Victim', count : 3},
            { value: 'Children', count : 1},
            { value: 'Educational Institutions', count : 4},
            { value: 'Children', count : 1},
            { value: 'Victim', count : 6},
            { value: 'Contact with Social Care', count : 1},
            { value: 'Incidents resulting in NFA', count : 6},
            { value: 'Public Order Offences', count : 8},
            { value: 'Relationship Breakdown', count : 8},
            { value: 'Assault on a Police Officer', count : 4},
            { value: 'Arson or threat thereof', count : 5},
            { value: 'Seperation following Marriage', count : 3},
            { value: 'Victim', count : 1},
            { value: 'Victim', count : 5},
            { value: 'Theft and Kindred Offences', count : 8},
            { value: 'Other', count : 1},
            { value: 'Dangerous Driving or DUI', count : 4},
            { value: 'Possession of Weapons', count : 4},
            { value: 'Emotional Abuse', count : 2},
            { value: 'Victim', count : 1},
            { value: 'Manslaughter', count : 1},
            { value: 'Victim', count : 1}
        ]

        return (
            <div  className="Login card" style={{"width" : "1000px", "textAlign": "center", "padding":"20px"}}>
                <h1>  {t("theme_tag_cloud_documents")}</h1>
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


export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(ThemeTagCloudDocuments));

