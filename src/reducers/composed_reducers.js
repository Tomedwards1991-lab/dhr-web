import {combineReducers} from "redux";
import {datasets, stats, selectedDataset, datasetFiles} from "./dataset_reducer";
import {auth} from "./auth_reducers";

const combinedReducers = combineReducers({
    stats,
    datasets,
    selectedDataset,
    datasetFiles,
    auth
});

export default combinedReducers;