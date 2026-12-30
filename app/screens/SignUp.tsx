import { useContext, useMemo, useState } from "react"
import { View, Text, TextInput, Alert } from "react-native"
import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"

import Container from "../components/components/Container"
import Comeback from "../components/components/Comeback"
import GoogleSignIn from "../components/auth/GoogleSignIn"
import SwitchAuth from "../components/auth/SwitchAuth"
import ButtonAuth from "../components/auth/ButtonAuth"
import PasswordInput from "../components/auth/PasswordInput"

import { authStyles } from "../styles/auth.styles"

import { StackNavigation } from "../types/props.types"

import { UserContext } from "../server/context/user.context"

import { signup } from "../providers/auth"

import { useLanguage } from "../hooks/useLanguage"

import { getFirebaseAuthError } from "../utils/errors"

import { getSignUpSchema, SignUpFormValues } from "../schemas/auth.schema"

const SignUpScreen = ({ navigation }: { navigation: StackNavigation }) => {

  const { helps, setHelpsAction } = useContext(UserContext)

  const [isGoogleLoading, setIsGoogleLoading] = useState<boolean>(false)
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false)
  const [authError, setAuthError] = useState<string | null>(null)

  const { t } = useLanguage()

  const schema = useMemo(() => getSignUpSchema(t), [t])

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<SignUpFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      username: "",
      password: "",
      confirmPassword: ""
    }
  })

  const onSubmit = async (data: SignUpFormValues) => {

    setAuthError(null)

    try {

      await signup(data.email, data.password, data.username, helps)
      reset()

      Alert.alert(
        t("verify_email_title"),
        t("verify_email_message"),
        [
          {
            text: "OK",
            onPress: () =>
              navigation.reset({
                index: 0,
                routes: [{ name: "Home" }]
              })
          }
        ]
      )

    } catch (e: any) {
      console.log(e)
      setAuthError(getFirebaseAuthError(e, t))
    }
  }

  const isBusy = isSubmitting || isGoogleLoading

  return (
    <Container>
      <Comeback handleBack={() => navigation.goBack()} t={t} />

      <View style={authStyles.containerAuth}>
        <View style={authStyles.containInputsAuth}>
          <Text style={authStyles.titleAuth}>{t("signUp_title")}</Text>

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={authStyles.inputAuth}
                placeholder="Email"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isBusy}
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
            errors.email &&
            <Text style={{ color: "#ff0000" }}>
              {errors.email.message}
            </Text>
          }

          <Controller
            control={control}
            name="username"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={authStyles.inputAuth}
                placeholder={t("username")}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isBusy}
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                maxLength={16}
                placeholderTextColor={"#00ACC1"}
              />
            )}
          />

          {
            errors.username &&
            <Text style={{ color: "#ff0000" }}>
              {errors.username.message}
            </Text>
          }

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <PasswordInput
                password={value}
                setPassword={onChange}
                setShowPassword={setShowPassword}
                showPassword={showPassword}
                placeholder={t("password")}
                editable={!isBusy}
              />
            )}
          />

          {
            errors.password &&
            <Text style={{ color: "#ff0000" }}>
              {errors.password.message}
            </Text>
          }

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, value } }) => (
              <PasswordInput
                password={value}
                setPassword={onChange}
                setShowPassword={setShowConfirmPassword}
                showPassword={showConfirmPassword}
                placeholder={t("confirm_password")}
                editable={!isBusy}
              />
            )}
          />

          {
            errors.confirmPassword &&
            <Text style={{ color: "#ff0000" }}>
              {errors.confirmPassword.message}
            </Text>
          }

          {
            authError &&
            <Text style={{ color: "#ff0000" }}>
              {authError}
            </Text>
          }

          <ButtonAuth
            buttonText={t("signUp")}
            handleAuth={handleSubmit(onSubmit)}
            disabled={isBusy}
            loading={isSubmitting}
          />

        </View>

        <SwitchAuth
          question={t("switch_signUp")}
          handlePress={() => navigation.replace("Login")}
          buttonText={t("login")}
          isSubmitting={isBusy}
        />

        <View style={authStyles.dividerContainer}>
          <View style={authStyles.dividerLine} />
          <Text style={authStyles.dividerText}>
            {t("or", { defaultValue: "o" })}
          </Text>
          <View style={authStyles.dividerLine} />
        </View>

        <GoogleSignIn
          t={t}
          setHelpsAction={setHelpsAction!}
          isSubmitting={isSubmitting}
          helps={helps}
          onLoadingChange={setIsGoogleLoading}
          onSuccess={() =>
            navigation.reset({
              index: 0,
              routes: [{ name: "Home" }]
            })
          }
        />

      </View>
    </Container>
  )
}

export default SignUpScreen