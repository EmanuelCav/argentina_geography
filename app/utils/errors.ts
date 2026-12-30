type TranslateFn = (key: string) => string

export const getFirebaseAuthError = (error: any, t: TranslateFn): string => {
    const code = error?.code

    switch (code) {
        case "auth/username-already-in-use":
            return t("auth_error_username_in_use")
        case "auth/invalid-credential":
        case "auth/user-not-found":
        case "auth/wrong-password":
            return t("auth_error_invalid_credential")
        case "auth/email-already-in-use":
            return t("auth_error_email_in_use")
        case "auth/weak-password":
            return t("auth_error_weak_password")
        case "auth/too-many-requests":
            return t("auth_error_too-many-requests")
        case "auth/network-request-failed":
            return t("auth_error_network")
        default:
            return t("auth_error_generic")
    }
}