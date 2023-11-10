import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import axios from "axios";
import {GET_DOCUMENT_VIEWER_DATA} from "../../constants/api_paths";
import {setFullScreen} from "../../actions/dataset_actions";
import PropTypes from "prop-types";

class DocumentViewer extends React.Component {

    state = {
        randomNumber: 0,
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
        pageNumber: 0,
        themes: [
            {text: 'failures_and_missed_opportunities', value: 1},
            {text: 'reports_assessments_etc', value: 2},
            {text: 'perpetrator', value: 3},
            {text: 'health_practicioners', value: 4},
            {text: 'aggression', value: 5},
            {text: 'substance_misuse', value: 6},
            {text: 'domestic_violence', value: 7},
            {text: 'safeguarding', value: 8},
            {text: 'police_contact', value: 9},
            {text: 'offending_history', value: 10},
            {text: 'social_services', value: 11},
            {text: 'educational_institutions', value: 12},
            {text: 'review_subject', value: 13},
            {text: 'vulnerabilities', value: 14},
            {text: 'housing_concerns', value: 15},
            {text: 'breakdown_in_family_relationships', value: 16},
            {text: 'financial_issues', value: 17},
            {text: 'victim_support', value: 18},
            {text: 'camhs', value: 19},
            {text: 'alcohol_misuse', value: 20}
        ],
        key: '',
        paginatedData: [],
    }

    async componentDidMount() {
        this.getReportsFromBackend()
    }

    highlightSentence = (themes) => {
        let result = ""
        for (let theme in themes) {
            if (this.state.showThemeOne && themes[theme] === 1) {
                result = result + 'theme-one '
            }
            if (this.state.showThemeTwo && themes[theme] === 2) {
                result = result + 'theme-two '
            }
            if (this.state.showThemeThree && themes[theme] === 3) {
                result = result + 'theme-three '
            }
            if (this.state.showThemeFour && themes[theme] === 4) {
                result = result + 'theme-four '
            }
            if (this.state.showThemeFive && themes[theme] === 5) {
                result = result + 'theme-five '
            }
            if (this.state.showThemeSix && themes[theme] === 6) {
                result = result + 'theme-one '
            }
            if (this.state.showThemeSeven && themes[theme] === 7) {
                result = result + 'theme-two '
            }
            if (this.state.showThemeEight && themes[theme] === 8) {
                result = result + 'theme-three '
            }
            if (this.state.showThemeNine && themes[theme] === 9) {
                result = result + 'theme-four '
            }
            if (this.state.showThemeTen && themes[theme] === 10) {
                result = result + 'theme-five '
            }
            if (this.state.showThemeEleven && themes[theme] === 11) {
                result = result + 'theme-one '
            }
            if (this.state.showThemeTwelve && themes[theme] === 12) {
                result = result + 'theme-two '
            }
            if (this.state.showThemeThirteen && themes[theme] === 13) {
                result = result + 'theme-three '
            }
            if (this.state.showThemeFourteen && themes[theme] === 14) {
                result = result + 'theme-four '
            }
            if (this.state.showThemeFifteen && themes[theme] === 15) {
                result = result + 'theme-five '
            }
            if (this.state.showThemeSixteen && themes[theme] === 16) {
                result = result + 'theme-one '
            }
            if (this.state.showThemeSeventeen && themes[theme] === 17) {
                result = result + 'theme-two '
            }
            if (this.state.showThemeEighteen && themes[theme] === 18) {
                result = result + 'theme-three '
            }
            if (this.state.showThemeNineteen && themes[theme] === 19) {
                result = result + 'theme-four '
            }
            if (this.state.showThemeTwenty && themes[theme] === 20) {
                result = result + 'theme-five '
            }
        }
        return result
    }

    nextPage = () => {
        this.setState({
            pageNumber: this.state.pageNumber + 1
        })

        this.getPaginatedData(this.state.pageNumber + 1)
    }

    prevPage = () => {
        this.setState({
            pageNumber: this.state.pageNumber - 1
        })

        this.getPaginatedData(this.state.pageNumber - 1)
    }

    getReportsFromBackend = () => {
        axios.get(GET_DOCUMENT_VIEWER_DATA, {
            params: {
                documentId: this.props.location.state.documentId
            }
        })
            .then(response => {
                this.setState({
                    selectedText: JSON.parse(response.data.result[0].text),
                    selectedTitle: response.data.result[0].title,
                    selectedTags: response.data.result[0].tags,
                    paginatedData: JSON.parse(response.data.result[0]?.text).slice(0, 24)

                })
            })
            .catch(error => {
                console.log(error)
            })
    }

    showButton = (value) => {
        for (let i in this.state.selectedText) {
            if (this.state.selectedText[i].themes.length > 0) {
                for (let j in this.state.selectedText[i].themes) {
                    if (value === this.state.selectedText[i]?.themes[j]) {
                        return false
                    }
                }
            }
        }
        return true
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
            paginatedData: this.state.selectedText?.slice(start, end)
        })
    }

    getSelectedTags = () => {
        let res = []
        for (let i in this.state.selectedTags) {
            let row = <span className={"tags"}>{this.state.selectedTags[i]}</span>
            res.push(row)
        }
        return res
    }

    render() {
        const {t} = this.props;

        return (
            <div className={this.props.fullscreen.isFullScreen ? "fs-card card" : "card"}>
                <button onClick={() => {
                    setFullScreen(!this.props.fullscreen.isFullScreen)
                }}>
                    {this.props.fullscreen.isFullScreen ? t("exit-full-screen") : t("full-screen")}
                </button>

                <div className={"doc-viewer-container"}>
                    <div className="title">
                        <h3>{this.state.selectedTitle}</h3>
                        {this.state.selectedTitle === "" && <br/>}
                    </div>
                    <div className="tag-cloud">
                        <h4>{t("tags")}: {this.getSelectedTags()}</h4>
                    </div>
                    <div className="document" style={{height: this.props.fullscreen.isFullScreen ? "1100px " : ""}}>
                        <page size="A4">
                            {this.state.paginatedData?.map((line, index) => (
                                <span className={this.highlightSentence(line.themes)} key={index}>{line.sentence}
                                    <br/></span>
                            ))}
                        </page>
                    </div>
                    <br/>
                    <button disabled={this.state.pageNumber === 0} onClick={() => {
                        this.prevPage()
                    }}>
                        {t("previous")}
                    </button>
                    &nbsp;
                    <button disabled={this.state.pageNumber === this.pageCount()} onClick={() => {
                        this.nextPage()
                    }}>
                        {t("next")}
                    </button>
                    &nbsp;
                    <button disabled={this.state.pageNumber === 0} onClick={() => {
                        this.prevPage()
                    }}>
                        {t("previous_theme_occurrence")}
                    </button>
                    &nbsp;
                    <button disabled={this.state.pageNumber === this.pageCount()} onClick={() => {
                        this.nextPage()
                    }}>
                        {t("next_theme_occurrence")}
                    </button>
                    <div className="themes">
                        <br/>
                        <h4>Themes:</h4>
                        <button className={this.state.showThemeOne ? "theme-one" : ""}
                                disabled={this.showButton(1)}
                                onClick={() => {
                                    this.setState({
                                        showThemeOne: !this.state.showThemeOne,
                                    })
                                }}>
                            {t(this.state.themes[0].text)}
                        </button>
                        &nbsp;
                        <button className={this.state.showThemeTwo ? "theme-two" : ""}
                                disabled={this.showButton(2)}
                                onClick={() => {
                                    this.setState({
                                        showThemeTwo: !this.state.showThemeTwo,
                                    })
                                }}>
                            {t(this.state.themes[1].text)}
                        </button>
                        &nbsp;
                        <button className={this.state.showThemeThree ? "theme-three" : ""}
                                disabled={this.showButton(3)}
                                onClick={() => {
                                    this.setState({
                                        showThemeThree: !this.state.showThemeThree,
                                    })
                                }}>
                            {t(this.state.themes[2].text)}
                        </button>
                        &nbsp;
                        <button className={this.state.showThemeFour ? "theme-four" : ""}
                                disabled={this.showButton(4)}
                                onClick={() => {
                                    this.setState({
                                        showThemeFour: !this.state.showThemeFour,
                                    })
                                }}>
                            {t(this.state.themes[3].text)}
                        </button>
                        &nbsp;
                        <button className={this.state.showThemeFive ? "theme-five" : ""}
                                disabled={this.showButton(5)}
                                onClick={() => {
                                    this.setState({
                                        showThemeFive: !this.state.showThemeFive,
                                    })
                                }}>
                            {t(this.state.themes[4].text)}
                        </button>
                        &nbsp;
                        <button className={this.state.showThemeSix ? "theme-one" : ""}
                                disabled={this.showButton(6)}
                                onClick={() => {
                                    this.setState({
                                        showThemeSix: !this.state.showThemeSix,
                                    })
                                }}>
                            {t(this.state.themes[5].text)}
                        </button>
                        &nbsp;
                        <button className={this.state.showThemeSeven ? "theme-two" : ""}
                                disabled={this.showButton(7)}
                                onClick={() => {
                                    this.setState({
                                        showThemeSeven: !this.state.showThemeSeven,
                                    })
                                }}>
                            {t(this.state.themes[6].text)}
                        </button>
                        &nbsp;
                        <button className={this.state.showThemeEight ? "theme-three" : ""}
                                disabled={this.showButton(8)}
                                onClick={() => {
                                    this.setState({
                                        showThemeEight: !this.state.showThemeEight
                                    })
                                }}>
                            {t(this.state.themes[7].text)}
                        </button>
                        &nbsp;

                        <button className={this.state.showThemeNine ? "theme-four" : ""}
                                disabled={this.showButton(9)}
                                onClick={() => {
                                    this.setState({
                                        showThemeNine: !this.state.showThemeNine,
                                    })
                                }}>
                            {t(this.state.themes[8].text)}
                        </button>
                        &nbsp;

                        <button className={this.state.showThemeTen ? "theme-five" : ""}
                                disabled={this.showButton(10)}
                                onClick={() => {
                                    this.setState({
                                        showThemeTen: !this.state.showThemeTen
                                    })
                                }}>
                            {t(this.state.themes[9].text)}
                        </button>
                        &nbsp;
                        <button className={this.state.showThemeEleven ? "theme-one" : ""}
                                disabled={this.showButton(11)}
                                onClick={() => {
                                    this.setState({
                                        showThemeEleven: !this.state.showThemeEleven
                                    })
                                }}>
                            {t(this.state.themes[10].text)}
                        </button>
                        &nbsp;
                        <button className={this.state.showThemeTwelve ? "theme-two" : ""}
                                disabled={this.showButton(12)}
                                onClick={() => {
                                    this.setState({
                                        showThemeTwelve: !this.state.showThemeTwelve
                                    })
                                }}>
                            {t(this.state.themes[11].text)}
                        </button>
                        &nbsp;

                        <button className={this.state.showThemeThirteen ? "theme-three" : ""}
                                disabled={this.showButton(13)}
                                onClick={() => {
                                    this.setState({
                                        showThemeThirteen: !this.state.showThemeThirteen
                                    })
                                }}>
                            {t(this.state.themes[12].text)}
                        </button>
                        &nbsp;
                        <button className={this.state.showThemeFourteen ? "theme-four" : ""}
                                disabled={this.showButton(14)}
                                onClick={() => {
                                    this.setState({
                                        showThemeFourteen: !this.state.showThemeFourteen
                                    })
                                }}>
                            {t(this.state.themes[13].text)}
                        </button>
                        &nbsp;
                        <button className={this.state.showThemeFifteen ? "theme-five" : ""}
                                disabled={this.showButton(15)}
                                onClick={() => {
                                    this.setState({
                                        showThemeFifteen: !this.state.showThemeFifteen
                                    })
                                }}>
                            {t(this.state.themes[14].text)}
                        </button>
                        &nbsp;

                        <button className={this.state.showThemeSixteen ? "theme-one" : ""}
                                disabled={this.showButton(16)}
                                onClick={() => {
                                    this.setState({
                                        showThemeSixteen: !this.state.showThemeSixteen
                                    })
                                }}>
                            {t(this.state.themes[15].text)}
                        </button>
                        &nbsp;
                        <button className={this.state.showThemeSeventeen ? "theme-two" : ""}
                                disabled={this.showButton(17)}
                                onClick={() => {
                                    this.setState({
                                        showThemeSeventeen: !this.state.showThemeSeventeen
                                    })
                                }}>
                            {t(this.state.themes[16].text)}
                        </button>
                        &nbsp;

                        <button className={this.state.showThemeEighteen ? "theme-three" : ""}
                                disabled={this.showButton(18)}
                                onClick={() => {
                                    this.setState({
                                        showThemeEighteen: !this.state.showThemeEighteen
                                    })
                                }}>
                            {t(this.state.themes[17].text)}
                        </button>
                        &nbsp;

                        <button className={this.state.showThemeNineteen ? "theme-four" : ""}
                                disabled={this.showButton(19)}
                                onClick={() => {
                                    this.setState({
                                        showThemeNineteen: !this.state.showThemeNineteen
                                    })
                                }}>
                            {t(this.state.themes[18].text)}
                        </button>
                        &nbsp;

                        <button className={this.state.showThemeTwenty ? "theme-five" : ""}
                                disabled={this.showButton(20)}
                                onClick={() => {
                                    this.setState({
                                        showThemeTwenty: !this.state.showThemeTwenty
                                    })
                                }}>
                            {t(this.state.themes[19].text)}
                        </button>
                    </div>
                </div>
            </div>
        )
    }
}

function mapStateToProps(state) {
    return {
        fullscreen: state.fullScreen
    }
}

const matchDispatchToProps = {}

DocumentViewer.propTypes = {
    fullscreen: PropTypes.any,
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DocumentViewer));
