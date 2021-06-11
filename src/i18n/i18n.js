import React from "react";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpApi from 'i18next-http-backend';

i18n
    .use(initReactI18next) // passes i18n down to react-i18next
    .use(LanguageDetector)
    .use(HttpApi)
    .init({
        supportedLngs: ["en", "cy"],
        fallbackLng: "en",

        interpolation: {
            escapeValue: false
        },
        detection : {
            order : ['htmlTag','cookie', 'localStorage', 'path'],
            caches : ['cookie']
        },
        backend : {
            loadPath: '/assets/locales/{{lng}}/translation.json',

        },
        react : {useSuspense: true}
    });

export default i18n