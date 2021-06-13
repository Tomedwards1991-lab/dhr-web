import './App.scss';
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import React, { Component } from "react";
import {Dashboard} from "./components/Dashboard/Dashboard";
import {DataSets} from "./components/DataSets/DataSets";
import {NoMatch} from "./components/Errors/NoMatch";
import {About} from "./components/About/About";
import {Groups} from "./components/Groups/Groups";
import {Organisations} from "./components/Organisations/Organisations";
import {Layout} from "./components/Layout/Layout";
import {NavigationBar} from "./components/NavBar/NavigationBar";
import AuthPage from "./components/Auth/AuthPage"
import  'bootstrap/dist/js/bootstrap'
import  'bootstrap/dist/css/bootstrap.min.css'


import {$$} from "./helpers/translationHelper"

function App () {
        return (
            <React.Fragment>
                <NavigationBar />
                <Layout>
                    <Router>
                        <Switch>
                            <Route exact path={"/"}  component={Dashboard}/>

                            <Route
                                path={"/login"}
                                component={AuthPage}
                            />

                            <Route
                                path={"/data-sets"}
                                component={DataSets}
                            />
                            <Route
                                path={"/organisations"}
                                component={Organisations}
                            />
                            <Route
                                path={"/groups"}
                                component={Groups}
                            />
                            <Route
                                path={"/about"}
                                component={About}
                            />
                            <Route
                                component={NoMatch}
                            />
                        </Switch>
                    </Router>
                </Layout>
            </React.Fragment>
        );
}

export default App;
