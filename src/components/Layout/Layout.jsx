import React from "react";
import {Container} from "react-bootstrap";
import PropTypes from "prop-types";

export const Layout =(props) => {
return (
    <Container>
        {props.children}
    </Container>
)
}
Layout.propTypes = {
    props: PropTypes.any
}