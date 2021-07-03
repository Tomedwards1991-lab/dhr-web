import {LOGIN_ERROR, LOGIN_SUCCESS, LOGOUT} from "../actions/actions";

export const loadState = () => {
    try {
        const serializedState = localStorage.getItem('login');
        if (serializedState === null) {
            return undefined;
        }
        return JSON.parse(serializedState);
    } catch (err) {
        return undefined;
    }
};

export const saveState = (login) => {
    try {
        const serializedState = JSON.stringify(login);
        localStorage.setItem('login', serializedState);
    } catch {
        // ignore write errors
    }
};

export const removeState = () => {
    localStorage.removeItem("login");
}

const initialState =
    loadState() ?? {}

export function auth(state = initialState, action) {
    switch (action.type) {
        case LOGIN_SUCCESS:{
            saveState({data: action.payload.data.result})
            return {...state, data: action.payload.data.result}
        }

        case LOGIN_ERROR:{
            return {...state, data: {"login": LOGIN_ERROR}}
        }

        case LOGOUT:{
            removeState()
            return {...state, initialState}
        }

        default:
            return state
    }

}