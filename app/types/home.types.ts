import { IButtonMenu } from "../interface/Game";
import { IUserRegistered } from "../interface/User";
import { StackNavigation, TopicsType } from "./props.types";

export type MenuPropsType = {
    navigation: StackNavigation;
    t: (scope: string, options?: Record<string, any>) => string;
    isConnection: boolean;
}

export type ButtonMenuPropsType = {
    handlePress: (route: keyof TopicsType) => void;
    button: IButtonMenu;
    t: (scope: string, options?: Record<string, any>) => string;
    disabled: boolean;
}

export type UserCardPropsType = {
    userData: IUserRegistered;
    handleRegister: () => void;
    handleLogin: () => void;
    t: (scope: string, options?: Record<string, any>) => string;
    loading: boolean;
    navigation: StackNavigation;
    isConnection: boolean;
    canConfigProfile: boolean;
}

export type LoginInfoPropsType = {
    handleRegister: () => void;
    handleLogin: () => void;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type ProfilePropsType = {
    userData: IUserRegistered | null;
    navigation: StackNavigation;
    canConfigProfile: boolean;
}

export type InformationPropsType = {
    userData: IUserRegistered | null;
    t: (scope: string, options?: Record<string, any>) => string;
}

export type WarningEmailPropsType = {
    isConnection: boolean;
    t: (scope: string, options?: Record<string, any>) => string;
    handleResendEmail: () => Promise<void>;
}