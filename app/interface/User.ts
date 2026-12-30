import { HelpType, StackNavigation } from "../types/props.types";
import { ICategory } from "./Game";

export interface IUser {
    amountOptions: number;
    amountQuestions: number;
    helps: number;
    categories: ICategory[];
    isAdd: boolean;
    optionsAction?: (optionData: IOptionUser, navigation: StackNavigation) => void;
    helpsAction?: (type: HelpType) => void;
    paymentAction?: (data: IPayment) => void;
    isFirstStart?: boolean;
    setIsFirstStart?: (isFirstStart: boolean) => void;
    isReviewed?: boolean;
    setIsReviewed?: (isReviewed: boolean) => void;
    topicsSelected?: ICategory[];
    categoryAllAction?: (isSelect: boolean) => void;
    handleTopicSelect?: (topicSelected: ICategory) => void;
    recordTopicAnswer?: (category: string, isCorrect: boolean, isImage: boolean) => void;
    setHelpsAction?: (data: number) => void;
}

export interface IUserRegistered {
    username: string;
    topics: ICategory[];
    helps: number;
    score: number;
    record: number;
    daily_points: number;
    monthly_points: number;
    last_played_date: string | null;
    last_played_month: string | null;
    streak_days: number;
    main_location: string | null;
    game: string;
    secondary_location: string | null;
    created_at: any;
    updated_at: any;
}

export interface IOptionUser {
    amountOptions: number;
    amountQuestions: number;
}

export interface ITent {
    title: string;
    description: string;
    price: number;
    quantity: number;
    isAdd: boolean;
}

export interface IPayment {
    isAdd: boolean;
    quantity: number;
}

export interface IUpdateProfilePayload {
    username: string;
    main_location: string | null;
    secondary_location: string | null;
}

export interface ICountryTabItem {
    name: string;
    flag: string;
}

export interface RankingUserItem extends Partial<IUserRegistered> {
    id: string;
    uid?: string;
    username: string;
    score: number;
    record: number;
    daily_points?: number;
    monthly_points?: number;
    main_location?: string | null;
}

export interface CooldownTime {
    days: number
    hours: number
}

export interface RankingLocationItem {
    main_location: string
    points: number
    users_count: number
}