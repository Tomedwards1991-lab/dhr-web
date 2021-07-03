import React from 'react';
import { Route, Redirect } from 'react-router-dom';
import { authHelper } from '../../helpers/auth_helper'
import { Routes } from '../../constants/routes';


const PrivateRoute = ({ component, ...rest }) => (
    <Route {...rest} render={(props) => (
        authHelper.isLoggedIn() ? (
            React.createElement(component, props)
        ) : (
                <Redirect to={{
                    pathname: Routes.LOGIN,
                    state: { from: props.location },
                }} />
            )
    )} />
);

export default PrivateRoute;