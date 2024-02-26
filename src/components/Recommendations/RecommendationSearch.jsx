import React from "react";
import {withTranslation} from "react-i18next";
import {connect} from "react-redux";
import {setSearchTerm} from "../../actions/search_actions";
import PropTypes from "prop-types";
import SearchByRecomTheme from "./SearchByRecomTheme";

class RecommendationSearch extends React.Component {
    state = {
        searchTerms: [],
        searchFilter: "name",
        searchValue: "",
        options: ["name", "publication-date", "report-type", "organisation", "theme"]
    }

    updateSearchTerm = (evt) => {
        setSearchTerm(evt.target.value).then(r => this.forceUpdate())
        this.setState({searchValue: evt.target.value})
    }

    updateSearchTermMultiSelect = (evt) => {
        setSearchTerm(evt.currentTarget.value).then(r => this.forceUpdate())
        this.setState({searchValue: evt.currentTarget.value})
    }

    onSelectChange = (evt) => {
        this.props.setFilterValue(evt.currentTarget.value)
        this.setState({searchFilter: evt.currentTarget.value})

        if (evt.currentTarget.value === "publication-date") {
            this.setState({searchValue: 2023})
        }
    }

    getInputField = (optionType) => {
        let field

        switch (this.state.searchFilter) {
            case "publication-date":
                field =
                    <select style={{marginTop: "1rem"}} className="col-2" onChange={this.updateSearchTermMultiSelect}
                            name="example">
                        <option value={2023}>2023</option>
                        <option value={2022}>2022</option>
                        <option value={2021}>2021</option>
                        <option value={2020}>2020</option>
                        <option value={2019}>2019</option>
                        <option value={2018}>2018</option>
                        <option value={2017}>2017</option>
                        <option value={2016}>2016</option>
                        <option value={2015}>2015</option>
                        <option value={2014}>2014</option>
                        <option value={2013}>2013</option>
                        <option value={2012}>2012</option>
                        <option value={2011}>2011</option>
                        <option value={2010}>2010</option>
                    </select>
                break;
            case "theme":
                field = <SearchByRecomTheme passedTags={this.props.searchTerm}/>
                break;
            default:
                field =
                    <input className="col-sm" value={this.props.searchTerm} onChange={this.updateSearchTerm} type="text"
                           id="lname" name="lname"/>
        }

        return field
    }

    render() {
        const {t} = this.props;
        return (
            <div className="" style={{"width": "100%", "textAlign": "center", "padding": "20px"}}>
                <h1> {t("recommendations")}</h1>
                <br/>
                <div className="row">

                    {this.state.searchTerms.map((option, index) => (
                        <div>{option.filter} - {option.value} &nbsp;
                            <button onClick={() => {
                                let options = this.state.searchTerms
                                options = options.filter(item => item !== option)
                                let allOptions = this.state.options
                                allOptions.push(option.filter)
                                this.setState({searchTerms: options, options: allOptions})
                            }}> x
                            </button>
                        </div>
                    ))}

                    <select style={{marginTop: "1rem"}} className="col-2" onChange={this.onSelectChange} name="example">
                        {this.state.options.map((option) => (
                            <option value={option}>{t(option)}</option>
                        ))}
                    </select>

                    {this.getInputField()}

                    &nbsp;
                    {this.state.options.length > 1 && <button onClick={() => {
                        let search = this.state.searchTerms
                        let term = {filter: this.state.searchFilter, value: this.state.searchValue}
                        search.push(term)
                        let options = this.state.options
                        options = options.filter(item => item !== this.state.searchFilter)

                        this.setState({
                            searchTerms: search,
                            options: options,
                            searchFilter: options[0],
                            searchValue: ""
                        })
                    }} className="col-1" disabled={this.state.searchValue === ""}>+</button>}
                </div>
            </div>
        )
    }
}

function mapStateToProps(state) {
    return {
        searchTerm: state.search.term
    }
}

const matchDispatchToProps = {}

RecommendationSearch.propTypes = {
    searchTerm: PropTypes.any
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(RecommendationSearch));