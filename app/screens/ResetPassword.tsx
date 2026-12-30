import { useMemo, useState } from "react"
import { View, Text, TextInput, Alert } from "react-native"
import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"

import Container from "../components/components/Container"
import Comeback from "../components/components/Comeback"
import ButtonAuth from "../components/auth/ButtonAuth"

import { authStyles } from "../styles/auth.styles"

import { StackNavigation } from "../types/props.types"

import { useLanguage } from "../hooks/useLanguage"

import { getFirebaseAuthError } from "../utils/errors"

import { resetPassword } from "../providers/auth"

import { getResetPasswordSchema, ResetPasswordFormValues } from "../schemas/auth.schema"

const ResetPasswordScreen = ({ navigation }: { navigation: StackNavigation }) => {

    const [successMessage, setSuccessMessage] = useState<string | null>(null)
    const [authError, setAuthError] = useState<string | null>(null)

    const { t } = useLanguage()

    const schema = useMemo(() => getResetPasswordSchema(t), [t])

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<ResetPasswordFormValues>({
        resolver: yupResolver(schema),
        defaultValues: {
            email: ""
        }
    })

    const onSubmit = async (data: ResetPasswordFormValues) => {

        setAuthError(null)
        setSuccessMessage(null)

        try {

            await resetPassword(data.email)
            reset()
            setSuccessMessage(t("success_reset"))

            Alert.alert(
                t("email_send"),
                t("check_email_reset"),
            )

        } catch (e: any) {
            console.log(e)
            setAuthError(getFirebaseAuthError(e, t))
        }
    }

    return (
        <Container>
            <Comeback handleBack={() => navigation.goBack()} t={t} />

            <View style={authStyles.containerAuth}>
                <View style={authStyles.containInputsAuth}>
                    <Text style={authStyles.titleAuth}>{t("restart_password")}</Text>

                    <Controller
                        control={control}
                        name="email"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                style={authStyles.inputAuth}
                                placeholder="Email"
                                autoCapitalize="none"
                                autoCorrect={false}
                                editable={!isSubmitting}
                                keyboardType="email-address"
                                value={value}
                                onBlur={onBlur}
                                onChangeText={onChange}
                                maxLength={40}
                                placeholderTextColor={"#00ACC1"}
                            />
                        )}
                    />

                    {
                        successMessage &&
                        <Text style={{ color: '#0a8f08' }}>
                            {successMessage}
                        </Text>
                    }

                    {
                        errors.email &&
                        <Text style={{ color: '#ff0000' }}>
                            {errors.email.message}
                        </Text>
                    }

                    {
                        authError &&
                        <Text style={{ color: '#ff0000' }}>
                            {authError}
                        </Text>
                    }

                    <ButtonAuth
                        buttonText={t("send")}
                        handleAuth={handleSubmit(onSubmit)}
                        disabled={isSubmitting}
                        loading={isSubmitting}
                    />

                </View>

            </View>
        </Container>
    )
}

export default ResetPasswordScreen