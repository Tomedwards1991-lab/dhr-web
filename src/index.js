import React, {Suspense} from 'react';
import ReactDOM from 'react-dom';
import './index.scss';
import App from './App';
import reportWebVitals from './reportWebVitals';
import "./i18n/i18n"
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpApi from 'i18next-http-backend';

import "flag-icon-css/css/flag-icon.min.css"

i18n
    .use(initReactI18next)
    .use(LanguageDetector)
    .use(HttpApi)
    .init({
        fallbackLng: "en",

        interpolation: {
            escapeValue: false
        },
        detection : {
            order : ['cookie','htmlTag', 'localStorage', 'path'],
            caches : ['cookie']
        },
        backend : {
            loadPath: '/Assets/locales/{{lng}}/translation.json',

        },
        react : {useSuspense: false}
    });

ReactDOM.render(
  <React.StrictMode>
      <Suspense fallback={<div/>}>
          <App />
      </Suspense>
  </React.StrictMode>,
  document.getElementById('root')
);

reportWebVitals();
