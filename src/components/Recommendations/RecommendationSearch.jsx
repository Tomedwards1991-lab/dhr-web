import React from "react";
import {withTranslation} from "react-i18next";
import {connect} from "react-redux";
import history from "../../helpers/history";
import {Routes} from "../../constants/routes";
import {setSearchTerm} from "../../actions/search_actions";
import PropTypes from "prop-types";
import CustomMultiSelect from "../shared/CustomMultiSelect";

class RecommendationSearch extends React.Component {
    agencies = () => {
        const allThemes = {
            'AF': 'Police contact',
            'SQ': 'Aggression',
            'AR': 'Child Safeguarding',
            'HY': 'Mental Health Issues',
        };


        return Object.entries(allThemes).map(([key, value]) => {
            return {value: key.toLowerCase(), text: value}
        });
    }

    topics = () => {
        const allThemes = {
            'AF': 'Police contact',
            'SQ': 'Aggression',
        };


        return Object.entries(allThemes).map(([key, value]) => {
            return {value: key.toLowerCase(), text: value}
        });
    }


    updateSearchTerm = (evt) => {
        setSearchTerm(evt.target.value).then(r => this.forceUpdate())
    }

    onSelectChange = (evt) => {
        this.props.setFilterValue(evt.currentTarget.value)
    }

    render(){
        const { t } = this.props;
        return (
            <div  className="card" style={{"width" : "100%", "textAlign": "center", "padding":"20px"}}>
                <h1> {t("recommendations")}</h1>
                <br/>
                <div className="row">
                    {t("search_by_name")} &nbsp; <input className="col-sm ml-5" value={this.props.searchTerm} onChange={this.updateSearchTerm} type="text" id="lname" name="lname" />
                </div>
                <br/>
                <div className="row">
                    <CustomMultiSelect options={this.agencies()}
                                       selectedValues={[]}
                                       onSelect={() => {}}
                                       onRemove={() => {}}
                                       displayValue="text"
                                       placeholder={t('agencies')}
                                       closeIcon='cancel'
                                       avoidHighlightFirstOption={true}
                                       isFieldValid={true}
                                       formClass={"formclass"}/>
                </div>
                <br/>
                <div className="row">
                    <CustomMultiSelect options={this.topics()}
                                       selectedValues={[]}
                                       onSelect={() => {}}
                                       onRemove={() => {}}
                                       displayValue="text"
                                       placeholder={t('topics')}
                                       closeIcon='cancel'
                                       avoidHighlightFirstOption={true}
                                       isFieldValid={true}
                                       formClass={"formclass"}/>
                </div>
                <br/>
                <div className="row">
                    <select className="col-4" onChange={() => {}} name="example">
                        <option value="name">Last Week</option>
                        <option value="name">Last Month</option>
                        <option value="name">Last Year</option>
                        <option value="name">All Time</option>
                    </select>
                </div>
            </div>
        )
    }
}

function mapStateToProps(state){
    return {
        searchTerm: state.search.term
    }
}

const matchDispatchToProps = {
}

RecommendationSearch.propTypes = {
    searchTerm: PropTypes.any
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(RecommendationSearch));