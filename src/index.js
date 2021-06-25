import React, {Suspense} from 'react';
import ReactDOM from 'react-dom';
import './index.scss';
import App from './App';
import reportWebVitals from './reportWebVitals';
import "./i18n/i18n"
import {Provider} from "react-redux"

import "flag-icon-css/css/flag-icon.min.css"
import '@fortawesome/fontawesome-free/css/all.css';

import store from "./store";


ReactDOM.render(
  <React.StrictMode>
      <Suspense fallback={<div/>}>
          <Provider store = {store} >
              <App />
          </Provider>
      </Suspense>
  </React.StrictMode>,
  document.getElementById('root')
);

reportWebVitals();
