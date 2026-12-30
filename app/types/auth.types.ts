export type PasswordInputPropsType = {
    showPassword: boolean;
    setShowPassword: (showPassword: boolean) => void;
    setPassword: (password: string) => void;
    password: string;
    placeholder: string;
    editable: boolean;
}

export type SwitchAuthPropsType = {
    handlePress: () => void;
    question: string;
    buttonText: string;
    isSubmitting: boolean;
}

export type ButtonAuthPropsType = {
    buttonText: string;
    handleAuth: () => void;
    disabled: boolean;
    loading: boolean;
}

export type GoogleSignInPropsType = {
    t: (scope: string, options?: Record<string, any>) => string;
    isSubmitting: boolean;
    helps: number;
    onLoadingChange: (data: boolean) => void;
    onSuccess: () => void;
    setHelpsAction: (data: number) => void;
}