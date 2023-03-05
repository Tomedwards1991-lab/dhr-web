import {
    LOGOUT
} from "../actions/actions";
import history from "../helpers/history";
import {Routes} from "../constants/routes";
import "core-js/stable";
// Needed for the generator functions which are transpiled from async await keywords
import "regenerator-runtime/runtime";
import {logout} from "../actions/auth_actions";

const MS_TO_MINUTE = 60 * 1000; //1 min

export function autoLogout(minutes = 30) {
    let timeoutInMins = minutes * MS_TO_MINUTE;
    let logoutFunction = async (dispatch, logged) => {

        if (!logged) {
            return;
        }

        try {
            await logout().then(() => {
                dispatch({type: LOGOUT});
                window.location.reload();
                history.push(Routes.LOGIN);
            });
        } catch (e) {
            console.log(e)
        }

    };
    return function (_ref) {
        let getState = _ref.getState;
        let dispatch = _ref.dispatch;

        let timeout = setTimeout(logoutFunction, timeoutInMins, dispatch, getState().auth?.data?.login === "SUCCESS");
        return function (next) {
            return function (action) {
                clearTimeout(timeout);
                timeout = setTimeout(logoutFunction, timeoutInMins, dispatch, getState().auth?.data?.login === "SUCCESS");
                return next(action);
            }
        }
    }
}

