import {FETCH_GROUPS_ERROR, FETCH_GROUPS_SUCCESS} from "../actions/actions";

export function groups(state = [], action) {
    switch (action.type) {
        case FETCH_GROUPS_SUCCESS:{
            return {...state, data: action.payload.data.result}
        }
        case FETCH_GROUPS_ERROR:{
            return {...state, data: []}
        }
        default:
            return state
    }
}
