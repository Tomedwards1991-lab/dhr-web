import { TagCloud } from 'react-tagcloud'
import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import {fetchTagCloud} from "../../actions/dataset_actions";
import {setSearchTerm} from "../../actions/search_actions";
import history from "../../helpers/history";
import {Routes} from "../../constants/routes";
import PropTypes from "prop-types";

class DashboardTagCloud extends React.Component {

    state = {
        tagCloud: []
    }

    async componentDidMount() {
        await fetchTagCloud().then((res) => {
            this.setState({tagCloud: res.data.result.tag_cloud})
        })
    }

    tagSelected = (tag) => {
        setSearchTerm(tag.value).then(r =>
            history.push(Routes.SEARCH)
        )
    }

    render() {
        const {t} = this.props;

        return (
            <div  className="Login card" style={{"width" : "400px", "textAlign": "center", "padding":"20px"}}>
                <h1>  {t("tag_cloud")}</h1>
                <TagCloud
                    minSize={12}
                    maxSize={35}
                    tags={this.state.tagCloud}
                    onClick={tag =>  this.tagSelected(tag)}
                />
            </div>
        )
    }
}



function mapStateToProps(state) {
    return {
        selectedDatasetFiles: state.datasetFiles.data,
        datasets: state.datasets.data,
        selectedDataset: state.selectedDataset.data
    }
}

const matchDispatchToProps = {}

DashboardTagCloud.propTypes = {
    selectedDatasetFiles: PropTypes.any,
    datasets: PropTypes.any,
    selectedDataset: PropTypes.any,
}
export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DashboardTagCloud));

