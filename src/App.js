import './App.scss';
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import React from "react";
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
import Footer from "./components/Footer/Footer";



class App extends React.Component{
    render(){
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
}

export default App;
