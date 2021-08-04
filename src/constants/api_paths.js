const SERVER_URL = process.env.REACT_APP_SERVER_API_URL

export const GET_DATASET = `${SERVER_URL}/api/reports`
export const GET_DATASET_STATS = `${SERVER_URL}/api/report-stats`
export const GET_DATASET_FILES = `${SERVER_URL}/api/dataset-files`
export const GET_DATASETS = `${SERVER_URL}/api/datasets`
export const POST_DATASET = `${SERVER_URL}/api/create-dataset`
export const POST_FILE = `${SERVER_URL}/api/add-file-to-dataset`
export const LOGIN = `${SERVER_URL}/api/login`