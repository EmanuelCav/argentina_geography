import { ICategory } from "../interface/Game"
import { IUserRegistered } from "../interface/User";
import { StackNavigation } from "./props.types";

export type BodyStatisticsPropsType = {
    t: (scope: string, options?: Record<string, any>) => string;
    categories: ICategory[];
}

export type StatisticPropsType = {
    t: (scope: string, options?: Record<string, any>) => string;
    category: ICategory;
}

export type UserInfoPropsType = {
    userData: IUserRegistered | null;
    navigation: StackNavigation;
    t: (scope: string, options?: Record<string, any>) => string;
    canConfigProfile: boolean;
}

export type HeaderStatisticsPropsType = {
    t: (scope: string, options?: Record<string, any>) => string;
    topics: ICategory[];
    record: number | null;
}