import {
    FETCH_SEARCH_QUERY_ERROR,
    FETCH_SEARCH_QUERY_SUCCESS, FETCH_THEME_SEARCH_QUERY_ERROR, FETCH_THEME_SEARCH_QUERY_SUCCESS,
    SET_SEARCH_TERM, SET_THEME_SEARCH_TERM
} from "../actions/actions";

export function search(state = {term:"", data: []}, action) {
    switch (action.type) {
        case SET_SEARCH_TERM:{
            return {...state, term: action.payload}
        }
        case SET_THEME_SEARCH_TERM:{
            return {...state, themes: action.payload.themes}
        }
        case FETCH_SEARCH_QUERY_SUCCESS:{
            return {...state, data: action.payload.data.result}
        }
        case FETCH_SEARCH_QUERY_ERROR:{
            return {...state, data: []}
        }
        case FETCH_THEME_SEARCH_QUERY_SUCCESS:{
            return {...state, documents: action.payload.data.result}
        }
        case FETCH_THEME_SEARCH_QUERY_ERROR:{
            return {...state, documents: []}
        }
        default:
            return state
    }
}