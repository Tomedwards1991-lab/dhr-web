import { TagCloud } from 'react-tagcloud'
import React from "react";
import {connect} from "react-redux";
import {withTranslation} from "react-i18next";
import {fetchTagCloud} from "../../actions/dataset_actions";

class DashboardTagCloud extends React.Component {

    state = {
        tagCloud: []
    }

    async componentDidMount() {
        await fetchTagCloud().then((res) => {
            console.log(res.data.result.tag_cloud)

            this.setState({tagCloud: res.data.result.tag_cloud})
        })
    }

    tagSelected = (tag) => {
        alert(tag.value)
    }

    render() {
        const {t} = this.props;

        const data = [
            { value: '2015', count: Math.floor(Math.random() * 100) },
            { value: '2016', count: Math.floor(Math.random() * 100) },
            { value: 'Adult Practice', count: Math.floor(Math.random() * 100) },
            { value: 'Child Practice', count: Math.floor(Math.random() * 100) },
            { value: 'Domestic Homicide', count: Math.floor(Math.random() * 100) },
            { value: 'Mental Health', count: Math.floor(Math.random() * 100) },
            { value: 'Review', count: Math.floor(Math.random() * 100) },
        ]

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


export default connect(mapStateToProps, matchDispatchToProps)(withTranslation()(DashboardTagCloud));

