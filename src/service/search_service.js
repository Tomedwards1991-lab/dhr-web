import axios from "axios";
import {GET_SEARCH_TERM, GET_THEME_SEARCH} from "../constants/api_paths";

export const searchService = {
    fetchDatasets,
    fetchDocuments
};

export async function fetchDatasets(searchTerm) {

    return await axios.get(GET_SEARCH_TERM, {
        params: {
            searchTerm: searchTerm.replace(/\s+/g, '%20')
        }
    })

}

export async function fetchDocuments(searchTerm) {
    let theme = searchTerm ? searchTerm.toString() : ""

    return await axios.get(GET_THEME_SEARCH, {
        params: {
            themes: theme
        }
    })

}