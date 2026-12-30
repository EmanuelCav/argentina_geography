import * as yup from "yup"

type TranslateFn = (key: string, params?: Record<string, unknown>) => string

export const getLoginSchema = (t: TranslateFn) =>
  yup.object({
    email: yup
      .string()
      .trim()
      .email(t("validation_email_invalid"))
      .required(t("validation_email_required")),
    password: yup
      .string()
      .required(t("validation_password_required"))
  })

export const getSignUpSchema = (t: TranslateFn) =>
  yup.object({
    email: yup
      .string()
      .trim()
      .email(t("validation_email_invalid"))
      .required(t("validation_email_required")),
    username: yup
      .string()
      .trim()
      .min(3, t("validation_username_min"))
      .max(16, t("validation_username_max"))
      .required(t("validation_username_required"))
      .matches(
        /^[\p{L}\p{N} _]+$/u,
        t("validation_username_invalid")
      ),
    password: yup
      .string()
      .min(6, t("validation_password_min"))
      .required(t("validation_password_required")),
    confirmPassword: yup
      .string()
      .oneOf(
        [yup.ref("password")],
        t("validation_password_mismatch")
      )
      .required(t("validation_confirm_password_required"))
  })

export const getResetPasswordSchema = (t: TranslateFn) =>
  yup.object({
    email: yup
      .string()
      .trim()
      .email(t("validation_email_invalid"))
      .required(t("validation_email_required")),
  })

export type LoginFormValues = yup.InferType<ReturnType<typeof getLoginSchema>>
export type SignUpFormValues = yup.InferType<ReturnType<typeof getSignUpSchema>>
export type ResetPasswordFormValues = yup.InferType<ReturnType<typeof getResetPasswordSchema>>