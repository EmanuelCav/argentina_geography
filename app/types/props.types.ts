import { RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { RankingUserItem } from "../interface/User";

export type RouteType = {
    Home: undefined;
    Standings: undefined;
    Statistics: undefined;
    Options: undefined;
    Tent: undefined;
    Categories: undefined;
    ProfileEdit: undefined;
    ProfileUser: {
        userId: string;
        initialUser: RankingUserItem;
    };
    SignUp: undefined;
    Login: undefined;
    ResetPassword: undefined;
    Playing: {
        isConnection: boolean;
    }
}

export type TopicsType = {
    Categories: undefined;
    Standings: undefined;
    Statistics: undefined;
    Options: undefined;
    Tent: undefined;
}

export type StackNavigation = NativeStackNavigationProp<RouteType>;

export type PlayingType = {
    route: RouteProp<RouteType, 'Playing'>;
    navigation: StackNavigation;
}

export type ProfileUserType = {
    route: RouteProp<RouteType, 'ProfileUser'>;
    navigation: StackNavigation;
}

export type Action = {
    type: string;
    payload?: any;
}

export type ButtonAcceptPropsType = {
    text: string;
    disabled: boolean;
    loading: boolean;
    handlePress: () => void;
}

export type ComebackPropsType = {
    t: (scope: string, options?: Record<string, any>) => string;
    handleBack: () => void
}

export type HelpType = 'add' | 'help';

export type NativeAdComponentPropsType = {
    onAdLoaded: () => void;
    onAdFailed: () => void;
    onTimeout: () => void;
    t: (scope: string, options?: Record<string, any>) => string;
}