import {FETCH_ORGANISATIONS_ERROR, FETCH_ORGANISATIONS_SUCCESS} from "../actions/actions";

export function organisations(state = [], action) {
    switch (action.type) {
        case FETCH_ORGANISATIONS_SUCCESS:{
            return {...state, data: action.payload.data.result}
        }
        case FETCH_ORGANISATIONS_ERROR:{
            return {...state, data: []}
        }
        default:
            return state
    }
}
