import { createStore } from 'redux'
import combinedReducers from './reducers/composed_reducers'

const store = createStore(combinedReducers)

export default store

