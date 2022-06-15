import {organisationsService} from "../service/organisations_service";
import store from "../store";
import {FETCH_ORGANISATIONS_ERROR,
        FETCH_ORGANISATIONS_SUCCESS} from "./actions";

export async function fetchOrganisations() {

    return await organisationsService.fetchOrganisations().then((res) => {
        if(res) {
            store.dispatch({type: FETCH_ORGANISATIONS_SUCCESS, payload: res})
        } else {
            store.dispatch({type: FETCH_ORGANISATIONS_ERROR})
        }
    })
}

export async function addOrganisation(form) {
    return await organisationsService.createOrganisations(form)
}