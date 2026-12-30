import * as yup from "yup"

type TranslateFn = (key: string, params?: Record<string, unknown>) => string

export const getProfileSchema = (t: TranslateFn) =>
    yup.object({
        username: yup
            .string()
            .trim()
            .min(3, t("validation_username_min"))
            .max(16, t("validation_username_max"))
            .required(t("validation_username_required"))
            .matches(
                /^[\p{L}\p{N} _]+$/u,
                t("validation_username_invalid")
            )
    })

export type ProfileFormValues = yup.InferType<ReturnType<typeof getProfileSchema>>