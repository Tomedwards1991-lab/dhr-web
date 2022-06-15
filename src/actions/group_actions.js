import {groupsService} from "../service/groups.service";
import store from "../store";
import {FETCH_GROUPS_ERROR,
        FETCH_GROUPS_SUCCESS} from "./actions";

export async function fetchGroups() {

    return await groupsService.fetchGroups().then((res) => {
        if(res) {
            store.dispatch({type: FETCH_GROUPS_SUCCESS, payload: res})
        } else {
            store.dispatch({type: FETCH_GROUPS_ERROR})
        }
    })
}

export async function addGroups(form) {
    return await groupsService.createGroup(form)
}
