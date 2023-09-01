import store from '../store'
import {
    LOGIN_ERROR,
    LOGIN_SUCCESS,
    LOGOUT, REGISTER_ERROR, REGISTER_SUCCESS
} from "./actions"
import {authService} from "../service/auth_service";

export async function login(email, password) {
    return await authService.login(email, password)
        .then((res) => {
            if(res && res.data.status !== "failed") {
                store.dispatch({type: LOGIN_SUCCESS, payload: res})
            } else {
                store.dispatch({type: LOGIN_ERROR})
            }
        })

}

export async function register(email, password) {
    return await authService.register(email, password)
        .then((res) => {
            if(res && res.data.status !== "failed") {
                store.dispatch({type: REGISTER_SUCCESS, payload: res})
            } else {
                store.dispatch({type: REGISTER_ERROR})
            }
        })

}

export async function deleteUser(user) {
    return await authService.deleteUser(user)
}

export async function logout() {
    store.dispatch({type: LOGOUT})
}
