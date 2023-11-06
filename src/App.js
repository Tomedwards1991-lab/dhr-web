import './App.scss';
import { Router, Switch } from "react-router-dom";
import React from "react";
import {Dashboard} from "./components/Dashboard/Dashboard";
import DataSets from "./components/DataSets/DataSets";
import {NoMatch} from "./components/Errors/NoMatch";
import {About} from "./components/About/About";
import Groups from "./components/Groups/Groups";
import Organisations from "./components/Organisations/Organisations";
import NavigationBar from "./components/NavBar/NavigationBar";
import AuthPage from "./components/Auth/AuthPage"
import  'bootstrap/dist/js/bootstrap'
import  'bootstrap/dist/css/bootstrap.min.css'
import Footer from "./components/Footer/Footer";
import {Routes} from "./constants/routes";
import {RouteWrapper} from "./components/wrapper/RouteWrapper";
import history from "./helpers/history";
import DataSet from "./components/DataSets/DataSet";
import viewPDF from "./components/PDFViewer/viewPDF";
import Search from "./components/Search/Search";
import Account from "./components/Account/Account";
import Register from "./components/Auth/Register";
import DocumentViewer from "./components/DocumentViewer/DocumentViewer";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import Recommendations from "./components/Recommendations/Recommendations";



class App extends React.Component{
    render(){
        return (
            <Router history={history}>
                        <NavigationBar
                            fullscreen = {this.props.fullscreen}
                        />
                        <Switch>
                            <RouteWrapper
                                isPrivate ={true}
                                exact path={Routes.DASHBOARD}
                                component={Dashboard}
                            />
                            <RouteWrapper
                                isPrivate ={false}
                                path={Routes.LOGIN}
                                component={AuthPage}
                            />

                            <RouteWrapper
                                isPrivate={false}
                                path = {Routes.REGISTER}
                                component={Register}
                            />

                            <RouteWrapper
                                isPrivate ={true}
                                path={Routes.DATA_SETS}
                                component={DataSets}
                            />

                            <RouteWrapper
                                isPrivate ={true}
                                path={Routes.VIEW_DATASET}
                                component={DataSet}
                            />

                            <RouteWrapper
                                isPrivate ={true}
                                path={Routes.RECOMMENDATIONS}
                                component={Recommendations}
                            />

                            <RouteWrapper
                                isPrivate ={true}
                                path={Routes.VIEW_PDF}
                                component={viewPDF}
                            />

                            <RouteWrapper
                                isPrivate={true}
                                path={Routes.SEARCH}
                                component={Search}
                            />

                            <RouteWrapper
                                isPrivate ={true}
                                path={Routes.ORGANISATIONS}
                                component={Organisations}
                            />
                            <RouteWrapper
                                isPrivate ={true}
                                path={Routes.GROUPS}
                                component={Groups}
                            />
                            <RouteWrapper
                                isPrivate ={true}
                                path={Routes.ABOUT}
                                component={About}
                            />
                            <RouteWrapper
                                isPrivate ={true}
                                path={Routes.DOC_VIEWER}
                                component={DocumentViewer}
                            />
                            <RouteWrapper
                                isPrivate ={true}
                                path={Routes.ACCOUNT}
                                component={Account}
                            />
                            <RouteWrapper
                                isPrivate ={true}
                                path="*"
                                component={Dashboard}
                            />
                        </Switch>
                    <Footer
                        fullscreen = {this.props.fullscreen}
                    />
            </Router>
        );
    }
}

function mapStateToProps(state){
    return {
        fullscreen: state.fullScreen}
}

const matchDispatchToProps = {
}

export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(App));