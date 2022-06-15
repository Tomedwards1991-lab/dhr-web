import axios from "axios";
import {GET_ORGANISATIONS, POST_ORGANISATION} from "../constants/api_paths";

export const organisationsService = {
    fetchOrganisations,
    createOrganisations
};

export async function fetchOrganisations() {
    return await axios.get(GET_ORGANISATIONS);
}

export async function createOrganisations(form) {
    return await axios.post(POST_ORGANISATION,
        {form})
}