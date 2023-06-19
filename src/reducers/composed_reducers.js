import {combineReducers} from "redux";
import {datasets, stats, selectedDataset, datasetFiles, selectedDatasetFile, fullScreen} from "./dataset_reducer";
import {groups} from "./groups_reducer";
import {organisations} from "./organisation_reducer";
import {auth} from "./auth_reducers";
import {search} from "./search_reducers";

const combinedReducers = combineReducers({
    stats,
    datasets,
    selectedDataset,
    selectedDatasetFile,
    fullScreen,
    datasetFiles,
    groups,
    organisations,
    auth,
    search
});

export default combinedReducers;