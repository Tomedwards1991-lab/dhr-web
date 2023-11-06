import {
    FETCH_DATASET_STATS_ERROR,
    FETCH_DATASET_STATS_SUCCESS,
    FETCH_DATASETS_ERROR,
    FETCH_DATASETS_FILES_ERROR,
    FETCH_DATASETS_FILES_SUCCESS,
    FETCH_DATASETS_SUCCESS,
    SELECT_DATASET, SELECT_DATASET_FILE, SET_FULL_SCREEN
} from "../actions/actions";

const statsInitialState = {
    data: {
        "datasets": 0,
        "organisations": 0,
        "groups": 0
    }
}

export function stats(state = statsInitialState, action) {
    switch (action.type) {
        case FETCH_DATASET_STATS_SUCCESS:{
            return {...state, data: action.payload.data.result}
        }

        case FETCH_DATASET_STATS_ERROR:{
            return {...state, data: statsInitialState}
        }

        default:
            return state
    }
}

export function datasets(state = [], action) {
    switch (action.type) {
        case FETCH_DATASETS_SUCCESS:{
            return {...state, data: action.payload.data.result}
        }
        case FETCH_DATASETS_ERROR:{
            return {...state, data: []}
        }
        default:
            return state
    }
}

export function datasetFiles(state = [], action){
    switch (action.type){
        case FETCH_DATASETS_FILES_SUCCESS: {
            alert("AHH")
            return {...state, data: action.payload.data.result}
        }
        case FETCH_DATASETS_FILES_ERROR:{
            return {...state, data: []}
        }
        default:
            return state
    }
}

export function selectedDataset(state = 0, action){
    switch (action.type) {
        case SELECT_DATASET: {
            return {...state, data: action.payload}
        }
        default:
            return state

    }
}

export function fullScreen(state = {isFullScreen: false}, action){
    switch (action.type) {
        case SET_FULL_SCREEN: {
            return {...state, isFullScreen: action.payload}
        }
        default:
            return state
    }
}


export function selectedDatasetFile(state = 0, action){
    switch (action.type) {
        case SELECT_DATASET_FILE: {
            return {...state, selectedFile: action.payload}
        }
        default:
            return state
    }
}