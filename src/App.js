import './App.scss';
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import React from "react";
import {Dashboard} from "./Components/Dashboard/Dashboard";
import {DataSets} from "./Components/DataSets/DataSets";
import {NoMatch} from "./Components/Errors/NoMatch";
import {About} from "./Components/About/About";
import {Groups} from "./Components/Groups/Groups";
import {Organisations} from "./Components/Organisations/Organisations";
import {Layout} from "./Components/Layout/Layout";
import {NavigationBar} from "./Components/NavBar/NavigationBar";
import AuthPage from "./Components/Auth/AuthPage"
import  'bootstrap/dist/js/bootstrap'
import  'bootstrap/dist/css/bootstrap.min.css'
import Footer from "./Components/Footer/Footer";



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
                    <Footer/>
                </Layout>
            </React.Fragment>
        );
}

export default App;
