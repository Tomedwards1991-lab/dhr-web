import React from 'react';
import {Route, Redirect} from 'react-router-dom';
import {authHelper} from '../../helpers/auth_helper'
import {Routes} from '../../constants/routes';
import PropTypes from "prop-types";


const PrivateRoute = ({component, ...rest}) => (
    <Route {...rest} render={(props) => (
        authHelper.isLoggedIn() ? (
            React.createElement(component, props)
        ) : (
            <Redirect to={{
                pathname: Routes.LOGIN,
                state: {from: props.location},
            }}/>
        )
    )}/>
);

PrivateRoute.propTypes = {
    pathname: PropTypes.any,
    state: PropTypes.any
}

export default PrivateRoute;