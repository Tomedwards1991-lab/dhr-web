import {DELETE, LOGIN, REGISTER} from "../constants/api_paths"
import axios from "axios";

export const authService = {
    login,
    register,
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

export async function register(email, password) {

    return await axios.post(REGISTER,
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