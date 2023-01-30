import {
    GET_DATASET_FILES,
    GET_DATASET_STATS,
    GET_DATASETS,
    GET_FILE_BY_NAME, GET_TAG_CLOUD,
    POST_DATASET,
    POST_FILE
} from "../constants/api_paths"
import axios from "axios";

export const reportsService = {
    fetchDatasetStats,
    fetchDatasets,
    fetchTagCloud,
    createDataSet,
    addFileToDataset,
    getFileByName,
    fetchSelectedDatasetFiles
};

export async function fetchDatasetStats() {

    return await axios.get(GET_DATASET_STATS);

}

export async function  fetchTagCloud() {
    return await axios.get(GET_TAG_CLOUD)
}

export async function getFileByName(fileName, saveName) {
    axios({
        url: GET_FILE_BY_NAME, //your url
        method: 'GET',
        params: {
            fileName: fileName
        },
        responseType: 'blob',
    }).then((response) => {
        const href = URL.createObjectURL(response.data);

        const link = document.createElement('a');
        link.href = href;
        link.setAttribute('download', saveName);
        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
        URL.revokeObjectURL(href);
    });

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