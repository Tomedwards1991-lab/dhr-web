import store from "../store";
import {
    FETCH_SEARCH_QUERY_ERROR,
    FETCH_SEARCH_QUERY_SUCCESS, FETCH_THEME_SEARCH_QUERY_ERROR, FETCH_THEME_SEARCH_QUERY_SUCCESS,
    SET_SEARCH_TERM, SET_THEME_SEARCH_TERM
} from "./actions";
import {searchService} from "../service/search_service";

export async function fetchDatasets( searchTerm ) {

    return await searchService.fetchDatasets(searchTerm).then((res) => {
        if(res) {
            store.dispatch({type: FETCH_SEARCH_QUERY_SUCCESS, payload: res})
        } else {
            store.dispatch({type: FETCH_SEARCH_QUERY_ERROR})
        }
    })
}

export async function fetchDocuments(searchTerm){
    return await searchService.fetchDocuments(searchTerm).then((res) => {
        if(res) {
            store.dispatch({type: FETCH_THEME_SEARCH_QUERY_SUCCESS, payload: res})
        } else {
            store.dispatch({type: FETCH_THEME_SEARCH_QUERY_ERROR})
        }
    })
}

export async function setSearchTerm(term) {
    store.dispatch({type: SET_SEARCH_TERM, payload: term})
}

export async function setThemeSearchTerm(term) {
    store.dispatch({type: SET_THEME_SEARCH_TERM, payload: term})
}
