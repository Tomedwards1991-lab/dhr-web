import {useTranslation} from "react-i18next";

export function $$ (string) {
    const {t} = useTranslation();
    return t(string)
}
