import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import _ from 'lodash';
import axios from "axios";


class NewDocumentViewer extends React.Component {

    state = {
        randomNumber: 0,
        search: '',
        viewSearch: true,
        viewThemeSearch: true,
        selectedTags: [],
        selectedText: [],
        selectedTitle: "",
        showThemeOne: false,
        showThemeTwo: false,
        showThemeThree: false,
        showThemeFour: false,
        showThemeFive: false,
        showThemeSix: false,
        showThemeSeven: false,
        showThemeEight: false,
        showThemeNine: false,
        showThemeTen: false,
        showThemeEleven: false,
        showThemeTwelve: false,
        showThemeThirteen: false,
        showThemeFourteen: false,
        showThemeFifteen: false,
        showThemeSixteen: false,
        showThemeSeventeen: false,
        showThemeEighteen: false,
        showThemeNineteen: false,
        showThemeTwenty: false,
        reports: [],
        pageNumber: 0,
        themes: [
            { text: 'Failures and Missed Opportunities', value: 1 },
            { text: 'Reports, Assessments, etc', value: 2 },
            { text: 'Perpetrator', value: 3 },
            { text: 'Health Practicioners', value: 4 },
            { text: 'Aggression', value: 5 },
            { text: 'Substance Misuse', value: 6 },
            { text: 'Domestic Violence', value: 7 },
            { text: 'Safeguarding', value: 8 },
            { text: 'Police Contact', value: 9 },
            { text: 'Offending History', value: 10 },
            { text: 'Social Services', value: 11 },
            { text: 'Educational Institutions', value: 12 },
            { text: 'Review Subject', value: 13 },
            { text: 'Vulnerabilities', value: 14 },
            { text: 'Housing Concerns', value: 15 },
            { text: 'Breakdown in Family Relationships', value: 16 },
            { text: 'Financial Issues', value: 17 },
            { text: 'Victim Support', value: 18 },
            { text: 'CAMHS', value: 19 },
            { text: 'Alcohol Misuse', value: 20 }
        ],
        documentThemeRank: [],
        key: '',
        paginatedData: [],
    }

    componentDidMount() {
        this.getReportsFromBackend()
        this.getPaginatedData(0)
    }

    keyUpHandler(e) {
        if (e.key === "Escape") {
            this.setState({
                viewSearch: true
            })
        }
    }

    filteredThemeList = (event) => {
        let showThemeOne = false
        let showThemeTwo = false
        let showThemeThree = false
        let showThemeFour = false
        let showThemeFive = false
        let showThemeSix = false
        let showThemeSeven = false
        let showThemeEight = false
        let showThemeNine = false
        let showThemeTen = false
        let showThemeEleven = false
        let showThemeTwelve = false
        let showThemeThirteen = false
        let showThemeFourteen = false
        let showThemeFifteen = false
        let showThemeSixteen = false
        let showThemeSeventeen = false
        let showThemeEighteen = false
        let showThemeNineteen = false
        let showThemeTwenty = false
        let viewSearch = true


        if (parseInt((event.target.value)) === 1) {
            showThemeOne = true
        }
        if (parseInt((event.target.value)) === 2) {
            showThemeTwo = true
        }
        if (parseInt((event.target.value)) === 3) {
            showThemeThree = true
        }
        if (parseInt((event.target.value)) === 4) {
            showThemeFour = true
        }
        if (parseInt((event.target.value)) === 5) {
            showThemeFive = true
        }
        if (parseInt((event.target.value)) === 6) {
            showThemeSix = true
        }
        if (parseInt((event.target.value)) === 7) {
            showThemeSeven = true
        }
        if (parseInt((event.target.value)) === 8) {
            showThemeEight = true
        }
        if (parseInt((event.target.value)) === 9) {
            showThemeNine = true
        }
        if (parseInt((event.target.value)) === 10) {
            showThemeTen = true
        }
        if (parseInt((event.target.value)) === 11) {
            showThemeEleven = true
        }
        if (parseInt((event.target.value)) === 12) {
            showThemeTwelve = true
        }
        if (parseInt((event.target.value)) === 13) {
            showThemeThirteen = true
        }
        if (parseInt((event.target.value)) === 14) {
            showThemeFourteen = true
        }
        if (parseInt((event.target.value)) === 15) {
            showThemeFifteen = true
        }
        if (parseInt((event.target.value)) === 16) {
            showThemeSixteen = true
        }
        if (parseInt((event.target.value)) === 17) {
            showThemeSeventeen = true
        }
        if (parseInt((event.target.value)) === 18) {
            showThemeEighteen = true
        }
        if (parseInt((event.target.value)) === 19) {
            showThemeNineteen = true
        }
        if (parseInt((event.target.value)) === 20) {
            showThemeTwenty = true
        }

        let documentThemeRank = []
        for (let report in this.state.reports) {
            let count = 0
            let totalCount = 0
            let document = JSON.parse(this.state.reports[report].text)
            for (let sentence in document) {
                for (let theme in document[sentence].themes) {
                    if (parseInt(document[sentence].themes[theme]) === parseInt((event.target.value))) {
                        count = count + 1
                    }
                }
                totalCount = totalCount + 1
            }
            let themePercentage = count / totalCount * 100
            themePercentage = Math.round(themePercentage * 100.0) / 100.0
            documentThemeRank.push({
                title: this.state.reports[report].title,
                text: this.state.reports[report].text,
                tags: this.state.reports[report].tags,
                showThemeSix: showThemeSix ,
                showThemeSeven: showThemeSeven,
                showThemeEight: showThemeEight ,
                showThemeNine: showThemeNine,
                showThemeTen: showThemeTen,
                showThemeEleven: showThemeEleven,
                showThemeTwelve: showThemeTwelve,
                showThemeThirteen: showThemeThirteen,
                showThemeFourteen: showThemeFourteen,
                showThemeFifteen: showThemeFifteen,
                showThemeSixteen: showThemeSixteen,
                showThemeSeventeen: showThemeSeventeen,
                showThemeEighteen: showThemeEighteen,
                showThemeNineteen: showThemeNineteen,
                showThemeTwenty: showThemeTwenty,
                relevance: themePercentage
            })
        }
        documentThemeRank = _.orderBy(documentThemeRank, 'relevance', 'desc')
        let viewThemeSearch = false

        this.setState({
            showThemeOne: showThemeOne,
            showThemeTwo: showThemeTwo,
            showThemeThree: showThemeThree,
            showThemeFour: showThemeFour,
            showThemeFive: showThemeFive,
            viewSearch: viewSearch,
            viewThemeSearch: viewThemeSearch,
            documentThemeRank: documentThemeRank
        })
    }

    handleSearchChange = (evt) => {
        this.setState({
            search: evt.target.value
        })
    }

    rankColor = (percent) => {
        if (percent < 10) {
            return 'theme-five'
        } else if (percent < 20) {
            return 'theme-one'
        } else {
            return 'theme-two'
        }
    }

    highlightsentence = (themes) => {
        let result = []
        for (let theme in themes) {
            if (this.state.showThemeOne && themes[theme] === 1) {
                result.push('theme-one')
            }
            if (this.state.showThemeTwo && themes[theme] === 2) {
                result.push('theme-two')
            }
            if (this.state.showThemeThree && themes[theme] === 3) {
                result.push('theme-three')
            }
            if (this.state.showThemeFour && themes[theme] === 4) {
                result.push('theme-four')
            }
            if (this.state.showThemeFive && themes[theme] === 5) {
                result.push('theme-five')
            }
            if (this.state.showThemeSix && themes[theme] === 6) {
                result.push('theme-one')
            }
            if (this.state.showThemeSeven && themes[theme] === 7) {
                result.push('theme-two')
            }
            if (this.state.showThemeEight && themes[theme] === 8) {
                result.push('theme-three')
            }
            if (this.state.showThemeNine && themes[theme] === 9) {
                result.push('theme-four')
            }
            if (this.state.showThemeTen && themes[theme] === 10) {
                result.push('theme-five')
            }
            if (this.state.showThemeEleven && themes[theme] === 11) {
                result.push('theme-one')
            }
            if (this.state.showThemeTwelve && themes[theme] === 12) {
                result.push('theme-two')
            }
            if (this.state.showThemeThirteen && themes[theme] === 13) {
                result.push('theme-three')
            }
            if (this.state.showThemeFourteen && themes[theme] === 14) {
                result.push('theme-four')
            }
            if (this.state.showThemeFifteen && themes[theme] === 15) {
                result.push('theme-five')
            }
            if (this.state.showThemeSixteen && themes[theme] === 16) {
                result.push('theme-one')
            }
            if (this.state.showThemeSeventeen && themes[theme] === 17) {
                result.push('theme-two')
            }
            if (this.state.showThemeEighteen && themes[theme] === 18) {
                result.push('theme-three')
            }
            if (this.state.showThemeNineteen && themes[theme] === 19) {
                result.push('theme-four')
            }
            if (this.state.showThemeTwenty && themes[theme] === 20) {
                result.push('theme-five')
            }
        }
        return result
    }

    nextPage = () => {
        this.setState({
            viewSearch: true,
            viewThemeSearch: true,
            pageNumber: this.state.pageNumber + 1
        })

        this.getPaginatedData(this.state.pageNumber + 1)
    }

    prevPage = () => {
        this.setState({
            viewSearch: true,
            viewThemeSearch: true,
            pageNumber: this.state.pageNumber - 1
        })

        this.getPaginatedData(this.state.pageNumber - 1)
    }

    getReportsFromBackend = () => {
        const path = "http://localhost:9900/api/reports"
        axios.get(path)
            .then(response => {
                this.setState({
                    reports: response.data.result
                })
                console.log(response.data.result)
            })
            .catch(error => {
                console.log(error)
            })
    }

    listClick = (text, tags, title) => {
        this.setState({
            selectedText: JSON.parse(text),
            selectedTags: JSON.parse(tags),
            selectedTitle: title,
            viewSearch: true,
            viewThemeSearch: true
        })
    }

    showButton = (value) => {
        for (let i in this.state.selectedText) {
            for (let j in this.selectedText[i].themes) {
                if (value === this.state.selectedText[i].themes[j]) {
                    return false
                }
            }
        }
        return true
    }

    filteredList = () => {
        return this.state.reports.filter(report => {
            return report.title.toLowerCase().includes(this.search.toLowerCase())
        })
    }

    pageCount = () => {
        let l = this.state.selectedText.length
        let s = 24
        return Math.ceil(l / s)
    }

    getPaginatedData(pageNumber) {
        const start = pageNumber * 24
        const end = start + 24
        this.setState({
            paginatedData: this.selectedText?.slice(start, end)
        })
    }

    getOptions = (options) => {
        let values = [];
        for (let i in options) {
            let value = {name: options[i].text, value: options[i].value}
            values.push(value);
        }
        return values;
    }

    createOption = option => (
        <option
            value={option.value}
            key={option.value}
        >
            {option.name}
        </option>
    );

    getRankedResults = () => {
        let res = [];

        for (let i in this.state.documentThemeRank) {
            let row = <span className={"list-item"}
                            onClick={() => {
                                this.listClick(this.state.documentThemeRank[i].text, this.state.documentThemeRank[i].tags, this.state.documentThemeRank[i].title)
                            }}>{this.state.documentThemeRank[i].title} <span
                className={"list-item-left" + this.rankColor(this.state.documentThemeRank[i].relevance)}>{this.state.documentThemeRank[i].relevance} % Relevant </span></span>
            res.push(row)
        }

        return res;
    }

    getResults = () => {
        let res = [];

        for (let i in this.state.filteredList) {
            let row = <span className={"list-item"}
                            onClick={() => {
                                this.listClick(this.state.filteredList[i].text, this.state.filteredList[i].tags, this.state.filteredList[i].title)
                            }}>{this.state.filteredList[i].title} <span
                className={"list-item-left" + this.rankColor(this.state.filteredList[i].relevance)}>{this.state.filteredList[i].relevance} % Relevant </span></span>
            res.push(row)
        }

        return res;
    }

    getSelectedTags = () => {
        let res = []
        for (let i in this.state.selectedTags) {
            let row = <span className={"tags"}>this.state.selectedTags[i]</span>
            res.push(row)
        }
        return res
    }

    createThemeOptions = () => this.getOptions(this.state.themes).map(this.createOption);


    render() {
        const {t} = this.props;


        return (
            <div className={"container"}>
                <input className={"search"}
                       type="text"
                       onKeyUp={(e) => {
                           this.keyUpHandler(e)
                       }}
                       placeholder="Search.."
                       value={this.state.search}
                       onChange={(event) => {
                           this.handleSearchChange(event)
                       }}
                       onClick={() => {
                           this.setState({viewSearch: false, viewThemeSearch: true})
                       }}
                />
                <select className={"search-by-theme"}
                        onClick={() => {
                            this.setState({viewThemeSearch: false, viewSearch: true})
                        }}
                        onChange={(e) => {
                            this.filteredThemeList(e)
                        }}
                        value={this.state.key}
                >
                    <option value="" disabled selected hidden>Search by Theme</option>
                    {this.createThemeOptions()}

                </select>

                <br/>

                {!this.state.viewThemeSearch && <div className="list">
                    {this.getRankedResults()}
                    {this.state.documentThemeRank.length === 0 && <span className="list-item">No results.</span>}
                </div>}

                {!this.state.viewSearch && <div className="list">
                    {this.getResults()}
                    {this.state.documentThemeRank.length === 0 && <span className="list-item">No results.</span>}
                </div>}

                <div className="title">
                    <h3>{this.state.selectedTitle}</h3>
                    {this.state.selectedTitle === "" && <br/>}
                </div>

                <div className="tag-cloud">
                    <h4>Tags: {this.getSelectedTags()}</h4>
                </div>

                <div className="document">
                    <page size="A4">
                        {this.state.paginatedData?.map((line, index) => (
                            <span className={this.highlightsentence(line.themes)} key={index}>{line.sentence}</span>
                        ))}
                    </page>
                </div>

                <br/>

                <button disabled={this.state.pageNumber === 0} onClick={() => {
                    this.prevPage()
                }}>
                    Previous
                </button>
                &nbsp;
                <button disabled={this.state.pageNumber === this.pageCount()} onClick={() => {
                    this.nextPage()
                }}>
                    Next
                </button>

                <br/>
                <br/>

                <div className="themes">
                    <h4>Themes:</h4>
                    <button className={this.state.showThemeOne ?? "selected-button"}
                            disabled={this.showButton(1)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeOne,
                                    viewSearch: true,
                                    viewThemeSearch: true


                                })
                            }}>
                        {this.state.themes[0].text}
                    </button>
                    &nbsp;
                    <button className={this.state.showThemeTwo ?? "selected-button"}
                            disabled={this.showButton(2)}
                            onClick={() => {
                                this.setState({
                                    showThemeTwo: !this.state.showThemeTwo,
                                    viewSearch: true,
                                    viewThemeSearch: true


                                })
                            }}>
                        {this.state.themes[1].text}
                    </button>
                    &nbsp;
                    <button className={this.state.showThemeThree ?? "selected-button"}
                            disabled={this.showButton(3)}
                            onClick={() => {
                                this.setState({
                                    showThemeThree: !this.state.showThemeThree,
                                    viewSearch: true,
                                    viewThemeSearch: true


                                })
                            }}>
                        {this.state.themes[2].text}
                    </button>
                    &nbsp;
                    <button className={this.state.showThemeFour ?? "selected-button"}
                            disabled={this.showButton(4)}
                            onClick={() => {
                                this.setState({
                                    showThemeFour: !this.state.showThemeFour,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[3].text}
                    </button>
                    &nbsp;
                    <button className={this.state.showThemeFive ?? "selected-button"}
                            disabled={this.showButton(5)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeFive,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[4].text}
                    </button>
                    &nbsp;

                    <br/>
                    <br/>
                    <button className={this.state.showThemeSix ?? "selected-button"}
                            disabled={this.showButton(6)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeSix,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[5].text}
                    </button>
                    &nbsp;
                    <button className={this.state.showThemeSeven ?? "selected-button"}
                            disabled={this.showButton(7)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeSeven,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[6].text}
                    </button>
                    &nbsp;
                    <button className={this.state.showThemeEight ?? "selected-button"}
                            disabled={this.showButton(8)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeEight,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[7].text}
                    </button>
                    &nbsp;
                    <button className={this.state.showThemeNine ?? "selected-button"}
                            disabled={this.showButton(9)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeNine,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[8].text}
                    </button>
                    &nbsp;
                    <button className={this.state.showThemeTen ?? "selected-button"}
                            disabled={this.showButton(10)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeTen,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[9].text}
                    </button>

                    <br/>
                    <br/>
                    &nbsp;
                    <button className={this.state.showThemeEleven ?? "selected-button"}
                            disabled={this.showButton(11)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeEleven,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[10].text}
                    </button>
                    &nbsp;
                    <button className={this.state.showThemeTwelve ?? "selected-button"}
                            disabled={this.showButton(12)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeTwelve,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[11].text}
                    </button>
                    &nbsp;
                    <button className={this.state.showThemeThirteen ?? "selected-button"}
                            disabled={this.showButton(13)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeThirteen,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[12].text}
                    </button>
                    &nbsp;
                    <button className={this.state.showThemeFourteen ?? "selected-button"}
                            disabled={this.showButton(14)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeFourteen,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[13].text}
                    </button>
                    &nbsp;
                    <button className={this.state.showThemeFifteen ?? "selected-button"}
                            disabled={this.showButton(15)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeFifteen,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[14].text}
                    </button>

                    &nbsp;

                    <br/>
                    <br/>
                    <button className={this.state.showThemeSixteen ?? "selected-button"}
                            disabled={this.showButton(16)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeSixteen,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[15].text}
                    </button>
                    &nbsp;

                    <button className={this.state.showThemeSeventeen ?? "selected-button"}
                            disabled={this.showButton(17)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeSeventeen,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[16].text}
                    </button>
                    &nbsp;

                    <button className={this.state.showThemeEighteen ?? "selected-button"}
                            disabled={this.showButton(18)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeEighteen,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[17].text}
                    </button>
                    &nbsp;

                    <button className={this.state.showThemeNineteen ?? "selected-button"}
                            disabled={this.showButton(19)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeNineteen,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[18].text}
                    </button>
                    &nbsp;

                    <button className={this.state.showThemeTwenty ?? "selected-button"}
                            disabled={this.showButton(20)}
                            onClick={() => {
                                this.setState({
                                    showThemeOne: !this.state.showThemeTwenty,
                                    viewSearch: true,
                                    viewThemeSearch: true
                                })
                            }}>
                        {this.state.themes[19].text}
                    </button>
                </div>

            </div>

        )
    }
}


function mapStateToProps(state) {
    return {}
}

const matchDispatchToProps = {}


export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(NewDocumentViewer));

