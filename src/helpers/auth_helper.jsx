import store from "../store"

export const authHelper ={
    isLoggedIn
};

/**
 * Check if a user is logged in
 *
 * @returns {boolean} true if user is logged in
 */
export function isLoggedIn() {
    const authData = store.getState().auth.data;
    return authData !== undefined && authData.login === "SUCCESS";
}