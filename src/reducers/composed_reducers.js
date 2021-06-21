import {combineReducers} from "redux";
import {dataset} from "./dataset_reducer";

const combinedReducers = combineReducers({
    datasets: dataset
});

export default combinedReducers;