import React from "react";
import {withTranslation} from "react-i18next";
import {connect} from "react-redux";
import history from "../../helpers/history";
import {Routes} from "../../constants/routes";
import {setSearchTerm} from "../../actions/search_actions";
import PropTypes from "prop-types";

class RecommendationSearch extends React.Component {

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
                    <input className="col-sm" value={this.props.searchTerm} onChange={this.updateSearchTerm} type="text" id="lname" name="lname" />

                    <select className="col-4" onChange={this.onSelectChange} name="example">
                        <option value="name">{t("search_by_name")}</option>
                        <option value="publication-date">{t("search_by_year_of_publication")}</option>
                        <option value="report-type">{t("search_by_report-type")}</option>
                        <option value="organisation">{t("search_by_organisation")}</option>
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