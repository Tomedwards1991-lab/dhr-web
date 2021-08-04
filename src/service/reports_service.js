import {GET_DATASET_FILES, GET_DATASET_STATS, GET_DATASETS, POST_DATASET, POST_FILE} from "../constants/api_paths"
import axios from "axios";

export const reportsService = {
    fetchDatasetStats,
    fetchDatasets,
    createDataSet,
    addFileToDataset,
    fetchSelectedDatasetFiles
};

export async function fetchDatasetStats() {

    return await axios.get(GET_DATASET_STATS);

}

export async function fetchSelectedDatasetFiles(datasetID) {
    return await axios.get(GET_DATASET_FILES, {
        params: {
            dataset: datasetID
        }
    })
}

export async function fetchDatasets() {

    return await axios.get(GET_DATASETS);

}

export async function addFileToDataset(form) {

    return await axios.post(POST_FILE,
        {form})

}

export async function createDataSet(form) {

    return await axios.post(POST_DATASET,
        {form})

}