import {LOGIN} from "../constants/api_paths"
import axios from "axios";

export const authService = {
    login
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