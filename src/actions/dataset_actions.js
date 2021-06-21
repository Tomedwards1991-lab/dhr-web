import { reportsService } from "../service/reports_service"
import store from '../store'
import {FETCH_DATASET_STATS_ERROR, FETCH_DATASET_STATS_SUCCESS} from "./actions"

export async function fetchDatasetStats() {

    return await reportsService.fetchDatasetStats()
        .then((res) => {
            if(res) {
                store.dispatch({type: FETCH_DATASET_STATS_SUCCESS, payload: res})
            } else {
                store.dispatch({type: FETCH_DATASET_STATS_ERROR})
            }
        })

}
