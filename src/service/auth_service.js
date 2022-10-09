import {DELETE, LOGIN} from "../constants/api_paths"
import axios from "axios";

export const authService = {
    login,
    deleteUser
};

export async function login(email, password) {

    return await axios.post(LOGIN,
        {},
        {
            params: {
                email,
                password
            }
        }
    );
}

export async function deleteUser(user) {
    return await axios.post(DELETE,{},
        {params: {user}})
}