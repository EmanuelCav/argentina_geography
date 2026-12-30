import { useContext, useMemo, useState } from "react"
import { View, Text, TextInput } from "react-native"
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

import { login } from "../providers/auth"

import { useLanguage } from "../hooks/useLanguage"

import { getFirebaseAuthError } from "../utils/errors"

import { getLoginSchema, LoginFormValues } from "../schemas/auth.schema"

const LoginScreen = ({ navigation }: { navigation: StackNavigation }) => {

  const { helps, setHelpsAction } = useContext(UserContext)

  const [isGoogleLoading, setIsGoogleLoading] = useState<boolean>(false)
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [authError, setAuthError] = useState<string | null>(null)

  const { t } = useLanguage()

  const schema = useMemo(() => getLoginSchema(t), [t])

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<LoginFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      password: ""
    }
  })

  const onSubmit = async (data: LoginFormValues) => {

    setAuthError(null)

    try {

      await login(data.email, data.password, setHelpsAction!)
      reset()

      navigation.reset({
        index: 0,
        routes: [{ name: "Home" }]
      })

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
            <Text style={authStyles.titleAuth}>{t("login_title")}</Text>

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={authStyles.inputAuth}
                  placeholderTextColor={"#00ACC1"}
                  placeholder="Email"
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!isBusy}
                  keyboardType="email-address"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  maxLength={40}
                />
              )}
            />

            {
              errors.email &&
              <Text style={{ color: '#ff0000' }}>
                {errors.email.message}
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
              <Text style={{ color: '#ff0000' }}>
                {errors.password.message}
              </Text>
            }

            {
              authError &&
              <Text style={{ color: '#ff0000' }}>
                {authError}
              </Text>
            }

            <ButtonAuth
              buttonText={t("login")}
              handleAuth={handleSubmit(onSubmit)}
              disabled={isBusy}
              loading={isSubmitting}
            />

          </View>

          <SwitchAuth
            question={t("switch_login")}
            handlePress={() => navigation.replace("SignUp")}
            buttonText={t("signUp")}
            isSubmitting={isBusy}
          />

          <SwitchAuth
            question={t("forgot_password")}
            handlePress={() => navigation.navigate("ResetPassword")}
            buttonText={t("recover_password")}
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

export default LoginScreen