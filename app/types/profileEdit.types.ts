import { ImageSourcePropType } from "react-native";
import { Control, FieldErrors, UseFormHandleSubmit } from "react-hook-form";

import { CooldownTime, ICountryTabItem } from "../interface/User";

export type FlagOption = {
    id: string;
    name: string;
    source: ImageSourcePropType;
}

export type CountryOption = {
    id: string;
    name: string;
    flag: ImageSourcePropType;
    subdivision: string[];
}

export type FormProfilePropsType = {
    t: (scope: string, options?: Record<string, any>) => string;
    isSubmitting: boolean;
    isLoggingOut: boolean;
    control: Control<{
        username: string;
    }, any, {
        username: string;
    }>;
    handleSubmit: UseFormHandleSubmit<{
        username: string;
    }, {
        username: string;
    }>;
    onSubmit: (data: {
        username: string;
    }) => Promise<void>;
    errors: FieldErrors<{
        username: string;
    }>;
    setLogoutModalVisible: (data: boolean) => void;
    setCountryModalVisible: (data: boolean) => void;
    selectedCountry: CountryOption | null;
    cooldowns: {
        username: CooldownTime | null;
        country: CooldownTime | null;
        province: CooldownTime | null;
    };
    isUsernameDisabled: boolean;
    isCountryDisabled: boolean;
    isRegionDisabled: boolean;
    setProvinceModalVisible: (data: boolean) => void;
    selectedProvince: string | null;
    submitError: string | null;
}

export type SelectMainLocationPropsType = {
    t: (scope: string, options?: Record<string, any>) => string;
    countryModalVisible: boolean;
    setCountryModalVisible: (data: boolean) => void;
    selectedCountry: CountryOption | null;
    handleSelectCountry: (country: CountryOption) => void;
}

export type SelectSecondaryLocationPropsType = {
    t: (scope: string, options?: Record<string, any>) => string;
    provinceModalVisible: boolean;
    setProvinceModalVisible: (data: boolean) => void;
    provinces: string[];
    selectedProvince: string | null;
    setSelectedProvince: (data: string | null) => void;
}

export type ModalLogoutPropsType = {
    t: (scope: string, options?: Record<string, any>) => string;
    isLoggingOut: boolean;
    logoutModalVisible: boolean;
    setLogoutModalVisible: (data: boolean) => void;
    handleConfirmLogout: () => Promise<void>;
}

export type MainLocationPropsType = {
    t: (scope: string, options?: Record<string, any>) => string;
    main_location: CountryOption;
    isSelected: boolean;
    onSelect: (country: CountryOption) => void;
}

export type SecondaryLocationPropsType = {
    province: string;
    isSelected: boolean;
    onSelect: (province: string) => void;
}

export type CountryTabPropsType = {
    item: ICountryTabItem;
    isSelected: boolean;
    onSelect: (regionName: string) => void;
}