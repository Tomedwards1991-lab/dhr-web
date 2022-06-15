import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import ReportViewer from "../../vue/ReportViewer.vue"

class DocumentViewer extends React.Component {


    render() {
        const {t} = this.props;


        return (
            <div  className="Login card" style={{"width" : "100%", "textAlign": "center", "padding":"20px"}}>
                <iframe src={"http://localhost:9901"} height={800} width={"100%"}/>
            </div>
        )
    }
}



function mapStateToProps(state) {
    return {
    }
}

const matchDispatchToProps = {}


export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DocumentViewer));

