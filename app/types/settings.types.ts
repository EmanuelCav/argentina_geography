import { SetStateAction } from "react"

import { IOptionUser } from "../interface/User"

export type ButtonOptionsPropsType = {
    value: number
    onPress: (value: number) => void
    amountOptions: number
}

export type AmountQuestionsPropsType = {
    amountQuestions: number;
    setOptionsUser: (optionsUser: SetStateAction<IOptionUser>) => void;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type AmountOptionsPropsType = {
    amountOptions: number;
    setOptionsUser: (optionsUser: SetStateAction<IOptionUser>) => void;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type SelectLanguagePropsType = {
    setIsSelectLanguage: (isSelectLanguage: boolean) => void;
    languageSelected: string;
    setLanguageSelected: (languageSelected: string) => void;
    changeLanguage: (lang: string) => Promise<void>;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type ChangeLanguageOptionsPropsType = {
    handleSelectLanguage: () => void;
    t: (scope: string, options?: Record<string, any>) => string;
    language: string;
}