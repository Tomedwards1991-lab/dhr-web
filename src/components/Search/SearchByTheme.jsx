import React from "react";
import {withTranslation} from "react-i18next";
import {connect} from "react-redux";
import CustomMultiSelect from "../shared/CustomMultiSelect";
import {fetchDocuments, setThemeSearchTerm} from "../../actions/search_actions";
import _ from "underscore";
import PropTypes from "prop-types";

class SearchByTheme extends React.Component {
    state = {
        themes : this.props.themes ? this.props.themes : []
    }

    updateThemeSearch = (fields) => {
        setThemeSearchTerm(fields)
        _.throttle(fetchDocuments(fields).then(r => {}) ,100)
    }

    themeOptions = () => {
        const allThemes = {
            'AF': 'Police contact',
            'SQ': 'Aggression',
            'AR': 'Child Safeguarding',
            'HY': 'Mental Health Issues',
            'EU': 'Substance Misuse',
            "aa" : 'Failures and Missed Opportunities',
            "ab" : 'Reports, Assessments, etc',
            "ac" : 'Perpetrator',
            "ad" : 'Health Practicioners',
            "af" : 'Substance Misuse',
            "ag" : 'Domestic Violence',
            "ah" : 'Safeguarding',
            "aj" : 'Offending History',
            "ak" : 'Social Services',
            "al" : 'Educational Institutions',
            "am" : 'Review Subject',
            "an" : 'Vulnerabilities',
            "ao" : 'Housing Concerns',
            "ap" : 'Breakdown in Family Relationships',
            "aq" : 'Financial Issues',
            "ar" : 'Victim Support',
            "as" : 'CAMHS',
            "at" : 'Alcohol Misuse',
        };


        return Object.entries(allThemes).map(([key, value]) => {
            return {value: key.toLowerCase(), text: value}
        });
    }

    onSelect = (selectedItem) => {
        const fields = Object.assign({}, this.state);
        fields['themes'].push(selectedItem);
        fields['validLanguagesField'] = true;
        this.setState(fields);
        this.updateThemeSearch(fields);

    }

    /**
     * Removes the item from the array and updates the state
     *
     * @param {string} removedItem - the removed item from the multiselect
     */
    onRemove = (removedItem) => {
        let newList = this.state.themes.filter(l => l !== removedItem);
        this.setState({themes :  newList});
        this.updateThemeSearch({themes :  newList})
    }

    render(){
        const { t } = this.props;
        return (
            <div  className="card" style={{"width" : "100%", "textAlign": "center", "padding":"20px"}}>
                <h1> {t("search_by_theme")}</h1>
                <br/>
                <div className='form-group'>
                    <input type='text' className='form-control' value={this.state.themes}
                           name='languages' onChange={this.onInputChange} readOnly required hidden/>
                    <CustomMultiSelect options={this.themeOptions()}
                                       selectedValues={this.state.themes}
                                       onSelect={this.onSelect}
                                       onRemove={this.onRemove}
                                       displayValue="text"
                                       placeholder={t('themes')}
                                       closeIcon='cancel'
                                       avoidHighlightFirstOption={true}
                                       isFieldValid={this.state.validLanguagesField}
                                       formClass={this.state.formclass}/>
                    <div className='invalid-feedback'>
                        {t('themes')}
                    </div>
                </div>
            </div>
        )
    }
}

function mapStateToProps(state){
    return {
        themes: state.search.themes
    }
}

const matchDispatchToProps = {
}

SearchByTheme.propTypes = {
    themes: PropTypes.object,
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(SearchByTheme));
