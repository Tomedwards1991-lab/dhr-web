import {reportsService} from "../service/reports_service"
import store from '../store'
import {
    FETCH_DATASET_STATS_ERROR,
    FETCH_DATASET_STATS_SUCCESS,
    FETCH_DATASETS_ERROR,
    FETCH_DATASETS_FILES_ERROR,
    FETCH_DATASETS_FILES_SUCCESS,
    FETCH_DATASETS_SUCCESS,
    SELECT_DATASET, SELECT_DATASET_FILE, SET_FULL_SCREEN
} from "./actions"

export async function fetchDatasetStats() {

    return await reportsService.fetchDatasetStats()
        .then((res) => {
            if(res) {
                store.dispatch({type: FETCH_DATASET_STATS_SUCCESS, payload: res})
            } else {
                store.dispatch({type: FETCH_DATASET_STATS_ERROR})
            }
        })

}

export async  function fetchTagCloud() {
    return await reportsService.fetchTagCloud()
}

export async function fetchDatasets() {

    return await reportsService.fetchDatasets().then((res) => {
        if(res) {
            store.dispatch({type: FETCH_DATASETS_SUCCESS, payload: res})
        } else {
            store.dispatch({type: FETCH_DATASETS_ERROR})
        }
    })
}

export async function addFileToDataset(form) {
    return await reportsService.addFileToDataset(form)
}

export async function getFile(filename, saveName){
    return await reportsService.getFileByName(filename, saveName)
}


export async function setSelectedDatasetFile(docId){
    store.dispatch({type: SELECT_DATASET_FILE, payload: docId})
}

export async function setSelectedDatasetFileandDataSetID(datasetId, docId){
    store.dispatch({type: SELECT_DATASET, payload: datasetId})
    store.dispatch({type: SELECT_DATASET_FILE, payload: docId})
}

export async function fetchSelectedDatasetFiles(dataSetId) {

    return await reportsService.fetchSelectedDatasetFiles(dataSetId).then((res) => {
        if(res) {
            store.dispatch({type: FETCH_DATASETS_FILES_SUCCESS, payload: res})
        } else {
            store.dispatch({type: FETCH_DATASETS_FILES_ERROR})
        }
    })
}

export function setSelectedDataSet(id){
    store.dispatch({type: SELECT_DATASET, payload: id})
}

export function setFullScreen(isFullScreen){
    store.dispatch({type: SET_FULL_SCREEN, payload: isFullScreen})
}

export async function createDataSet(form) {
    return await reportsService.createDataSet(form)
}
