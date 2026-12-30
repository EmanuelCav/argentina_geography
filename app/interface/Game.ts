import { Dispatch } from "react";

import { Action, StackNavigation, TopicsType } from "../types/props.types";

export interface IButtonMenu {
    navigate: keyof TopicsType;
    text: string;
}

export interface ICategory {
    category: string;
    corrects: number;
    questions: number;
    isImage: boolean;
}

export interface IGame {
    questions: IQuestion[];
    loading: boolean,
    gameAction?: (categories: ICategory[], amountQuesions: number, amountOptions: number, navigation: StackNavigation, isConnection: boolean) => Promise<void>;
    dispatch?: Dispatch<Action>;
}

export interface IQuestion {
    question: string;
    image?: string;
    options?: string[];
    category: string;
    text?: string;
    answer: string;
    isAnswer: boolean;
}

export interface ISessionTopicAnswer {
    category: string;
    isCorrect: boolean;
    isImage: boolean;
}

export interface SaveCompletedGameResult {
    isNewRecord: boolean;
}