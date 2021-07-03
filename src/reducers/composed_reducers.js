import {combineReducers} from "redux";
import {datasets} from "./dataset_reducer";
import {auth} from "./auth_reducers";

const combinedReducers = combineReducers({
    datasets,
    auth
});

export default combinedReducers;