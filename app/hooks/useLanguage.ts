import { useContext } from "react";

import { LanguageContext } from "../server/context/language.context";

export const useLanguage = () => {

    const ctx = useContext(LanguageContext);

    if (!ctx) {
        throw new Error('Error using language');
    }

    return ctx;
};