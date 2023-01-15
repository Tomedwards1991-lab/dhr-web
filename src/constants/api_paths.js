const SERVER_URL = process.env.REACT_APP_SERVER_API_URL

export const GET_DATASET_STATS = `${SERVER_URL}/api/report-stats`
export const GET_DATASET_FILES = `${SERVER_URL}/api/dataset-files`
export const GET_SEARCH_TERM = `${SERVER_URL}/api/search`
export const GET_THEME_SEARCH = `${SERVER_URL}/api/theme-search`
export const GET_DATASETS = `${SERVER_URL}/api/datasets`
export const POST_DATASET = `${SERVER_URL}/api/create-dataset`
export const GET_GROUPS = `${SERVER_URL}/api/groups`
export const UPLOAD_FILE = `${SERVER_URL}/api/upload`
export const GET_FILE_BY_NAME = `${SERVER_URL}/api/download-file`
export const POST_GROUP = `${SERVER_URL}/api/create-group`
export const GET_ORGANISATIONS = `${SERVER_URL}/api/organisations`
export const POST_ORGANISATION = `${SERVER_URL}/api/create-organisation`
export const POST_FILE = `${SERVER_URL}/api/add-file-to-dataset`
export const LOGIN = `${SERVER_URL}/api/login`
export const REGISTER = `${SERVER_URL}/api/register`
export const DELETE = `${SERVER_URL}/api/delete`