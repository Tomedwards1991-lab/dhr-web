import axios from "axios";
import {GET_GROUPS, POST_GROUP} from "../constants/api_paths";

export const groupsService = {
    fetchGroups,
    createGroup
};

export async function fetchGroups() {
    return await axios.get(GET_GROUPS);
}

export async function createGroup(form) {
    return await axios.post(POST_GROUP,
        {form})
}