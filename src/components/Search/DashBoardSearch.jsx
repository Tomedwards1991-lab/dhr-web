import React from "react";
import {withTranslation} from "react-i18next";
import {connect} from "react-redux";
import history from "../../helpers/history";
import {Routes} from "../../constants/routes";
import {setSearchTerm} from "../../actions/search_actions";

class DashBoardSearch extends React.Component {

    updateSearchTerm = (evt) => {
        setSearchTerm(evt.target.value).then(r => this.forceUpdate())
    }

    onSelectChange = (evt) => {
        this.props.setFilterValue(evt.currentTarget.value)
    }

    getWidth = () => {
        if (this.props.buttonHidden && !this.props.showFilters){
            return "98%"
        } else if (this.props.buttonHidden && this.props.showFilters){
            return "78%"
        } else {
            return "88%"
        }

    }

    render(){
        const { t } = this.props;
        return (
            <div  className="card" style={{"width" : "100%", "textAlign": "center", "padding":"20px"}}>
                <h1> {t("search")}</h1>
                <br/>
                <div className="row">
                    <input value={this.props.searchTerm} onChange={this.updateSearchTerm} type="text" id="lname" name="lname" style={{"width" : this.getWidth(), "marginRight" : "1%" , "marginLeft" : "1%" }} />

                    {this.props.buttonHidden && this.props.showFilters && <select onChange={this.onSelectChange} style = {{"width":"15rem"}} name="example">
                        <option value="name">{t("search_by_name")}</option>
                        <option value="publication-date">{t("search_by_year_of_publication")}</option>
                        <option value="incident-date">{t("search_by_year_of_incident")}</option>
                        <option value="report-type">{t("search_by_report-type")}</option>
                        <option value="organisation">{t("search_by_organisation")}</option>
                    </select>}
                    {!this.props.buttonHidden && <input onClick={()=>{
                           history.push(Routes.SEARCH
                        )}} className="btn btn-primary btn-block " type="submit" value="Submit" style={{"width" : "10%"}} />}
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

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DashBoardSearch));