import { ActionDispatch } from "react";
import { User } from "@firebase/auth";

import { Action, HelpType } from "./props.types";
import { IQuestion } from "../interface/Game";

export type AnswerPropsType = {
    answer: boolean;
    correctAnswer: string;
    continueGame: () => void;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type FinishPropsType = {
    seconds: number;
    corrects: number;
    questions: number;
    showErrors: () => void;
    continueHome: () => void;
    isGameError: boolean;
    isAdd: boolean;
    changeHelp: (type: HelpType) => void;
    isConnection: boolean;
    isRecompensadoLoaded: boolean;
    isConnectionPlaying: boolean;
    earnedPoints: number;
    isNewRecord: boolean;
    user: User | null;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type StatisticsFinishPropsType = {
    seconds: number;
    corrects: number;
    questions: number;
    t: (scope: string, options?: Record<string, any>) => string;
    user: User | null;
    earnedPoints: number;
    isNewRecord: boolean;
    isConnectionPlaying: boolean;
}

export type ActionsFinishPropsType = {
    areErrors: boolean;
    showErrors: () => void;
    continueHome: () => void;
    isConnectionPlaying: boolean;
    isConnection: boolean;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type ShowExitPropsType = {
    continueHome: () => void;
    setIsExit: (isExit: boolean) => void;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type GameStatisticsPropsType = {
    seconds: number;
    dispatch: ActionDispatch<[action: Action]>;
    questions: number;
    numberQuestion: number;
    isCorrect: boolean;
    isIncorrect: boolean;
    isFinish: boolean;
    isPreFinish: boolean;
    helps: number;
    changeHelp: (type: HelpType) => void;
    exit: (isExit: boolean) => void;
    isHelped: boolean;
    isGameError: boolean;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type TimePropsType = {
    seconds: number;
    dispatch: ActionDispatch<[action: Action]>;
    isFinish: boolean;
    isPreFinish: boolean;
}

export type QuestionGameStatisticsPropsType = {
    questions: number,
    numberQuestion: number
}

export type OptionPropsType = {
    option: string;
    nextQuestion: (value: string) => void;
    disabled: boolean;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type OptionsPropsTypes = {
    options: string[];
    nextQuestion: (value: string) => void;
    optionsHelped: string[];
    isHelped: boolean;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type SectionOptionsPropsTypes = {
    options: string[];
    nextQuestion: (value: string) => void;
    disabledSet: Set<unknown> | null;
    t: (scope: string, options?: Record<string, any>) => string;
}
export type HelpsPropsType = {
    isAnswered: boolean;
    helps: number;
    changeHelp: (type: HelpType) => void;
}

export type ButtonMenuPropsType = {
    text: string;
    func: () => void;
    disabled: boolean;
}

export type ResponseAnswerPropsType = {
    answer: boolean;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type HelpAddPropsType = {
    changeHelp: (type: HelpType) => void;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type BackPropsType = {
    exit: (isExit: boolean) => void;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type PreFinishPropsType = {
    preFinish: () => void;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type QuestionPropsType = {
    question: IQuestion;
    t: (scope: string, options?: Record<string, any>) => string;
}