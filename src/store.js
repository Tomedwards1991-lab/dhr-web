import {applyMiddleware, compose, createStore} from 'redux'
import combinedReducers from './reducers/composed_reducers'
import thunk from "redux-thunk";
import {autoLogout} from "./utils/autoLogout";



const enhancer = compose(
    applyMiddleware(thunk),
    applyMiddleware(thunk, autoLogout()),
);

const store = createStore(combinedReducers, {}, enhancer);


export default store

