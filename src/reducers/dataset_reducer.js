import {FETCH_DATASET_STATS_ERROR, FETCH_DATASET_STATS_SUCCESS} from "../actions/actions";

const initialState = {
    data: {
        "datasets": 0,
        "organisations": 0,
        "groups": 0
    }
}

export function datasets(state = initialState, action) {
    switch (action.type) {
        case FETCH_DATASET_STATS_SUCCESS:{
            return {...state, data: action.payload.data.result}
        }

        case FETCH_DATASET_STATS_ERROR:{
            return {...state, data: initialState}
        }

        default:
            return state
    }

}