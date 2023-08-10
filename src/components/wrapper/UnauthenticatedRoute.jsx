import React from 'react';
import {Route, Redirect} from 'react-router-dom';
import {authHelper} from '../../helpers/auth_helper'
import {Routes} from '../../constants/routes';
import PropTypes from "prop-types";

const UnauthenticatedRoute = ({component, ...rest}) => (
    <Route {...rest} render={(props) => (
        !authHelper.isLoggedIn() ? (
            React.createElement(component, props)
        ) : (
            <Redirect to={{
                pathname: Routes.MAIN_PAGE,
                state: {from: props.location},
            }}/>
        )
    )}/>
);


UnauthenticatedRoute.propTypes = {
    pathname: PropTypes.any,
    state: PropTypes.any
}


export default UnauthenticatedRoute;