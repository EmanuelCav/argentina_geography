import { useCallback, useEffect, useMemo, useState } from "react"
import { Alert } from "react-native"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import AsyncStorage from "@react-native-async-storage/async-storage"

import Container from "../components/components/Container"
import Comeback from "../components/components/Comeback"
import LoadingSplash from "../components/response/LoadingSplash"
import FormProfile from "../components/profileEdit/FormProfile"
import SelectMainLocation from "../components/profileEdit/SelectMainLocation"
import SelectSecondaryLocation from "../components/profileEdit/SelectSecondaryLocation"
import ModalLogout from "../components/profileEdit/ModalLogout"

import { CountryOption } from "../types/profileEdit.types"
import { StackNavigation } from "../types/props.types"
import { CooldownTime } from "../interface/User"

import { useAuth } from "../hooks/useAuth"
import { useLanguage } from "../hooks/useLanguage"

import { MAIN_LOCATION_PROFILE } from "../utils/data"
import { getCooldownFromMs } from "../utils/profile"

import { getCooldownStorageKey, updateProfile } from "../providers/auth"

import { getProfileSchema, ProfileFormValues } from "../schemas/profile.schema"

const ProfileEditScreen = ({ navigation }: { navigation: StackNavigation }) => {

    const { userData, loading, reloadUser, logout, user } = useAuth()
    const { t } = useLanguage()

    const schema = useMemo(() => getProfileSchema(t), [t])

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<ProfileFormValues>({
        resolver: yupResolver(schema),
        defaultValues: {
            username: userData?.username ?? ""
        }
    })

    const [cooldowns, setCooldowns] = useState<{
        username: CooldownTime | null
        country: CooldownTime | null
        province: CooldownTime | null
    }>({
        username: null,
        country: null,
        province: null
    })

    const [logoutModalVisible, setLogoutModalVisible] = useState<boolean>(false)
    const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false)

    const [selectedCountry, setSelectedCountry] = useState<CountryOption | null>(null)
    const [selectedProvince, setSelectedProvince] = useState<string | null>(null)

    const [countryModalVisible, setCountryModalVisible] = useState<boolean>(false)
    const [provinceModalVisible, setProvinceModalVisible] = useState<boolean>(false)
    const [submitError, setSubmitError] = useState<string | null>(null)

    useEffect(() => {
        if (!userData) return

        reset({ username: userData.username ?? "" })

        if (userData.main_location) {
            const found = MAIN_LOCATION_PROFILE.find(
                (c) => c.name.toLowerCase() === userData.main_location?.toLowerCase()
            ) ?? null

            setSelectedCountry(found)

            if (found && userData.secondary_location && found.subdivision.includes(userData.secondary_location)) {
                setSelectedProvince(userData.secondary_location)
            } else {
                setSelectedProvince(null)
            }
        } else {
            setSelectedCountry(null)
            setSelectedProvince(null)
        }
    }, [userData?.username, userData?.main_location, userData?.secondary_location, reset])

    useEffect(() => {
        if (!user) return

        const loadCooldowns = async () => {
            const [u, c, p] = await Promise.all([
                AsyncStorage.getItem(getCooldownStorageKey("username", user.uid)),
                AsyncStorage.getItem(getCooldownStorageKey("main_location", user.uid)),
                AsyncStorage.getItem(getCooldownStorageKey("secondary_location", user.uid))
            ])

            setCooldowns({
                username: getCooldownFromMs(u),
                country: getCooldownFromMs(c),
                province: getCooldownFromMs(p)
            })
        }

        loadCooldowns()
    }, [user])

    const provinces = useMemo(
        () => selectedCountry?.subdivision ?? [],
        [selectedCountry]
    )

    const isUsernameDisabled = isSubmitting || Boolean(cooldowns.username)
    const isCountryDisabled = isSubmitting || Boolean(cooldowns.country)
    const isRegionDisabled = isSubmitting || !selectedCountry || Boolean(cooldowns.province)

    const handleSelectCountry = useCallback((country: CountryOption) => {
        setSelectedCountry(country)
        setSelectedProvince(null)
        setCountryModalVisible(false)
    }, [])


    const handleConfirmLogout = async () => {

        setIsLoggingOut(true)

        try {

            await logout()
            setLogoutModalVisible(false)
            navigation.reset({
                index: 0,
                routes: [{ name: "Home" }]
            })

        } catch (e: any) {
            Alert.alert(
                t("error"),
                t("error_logout")
            )
        } finally {
            setIsLoggingOut(false)
        }
    }

    const onSubmit = async (data: ProfileFormValues) => {
        setSubmitError(null)

        const nextUsername = data.username.trim()
        const nextCountry = selectedCountry ? selectedCountry.name : null
        const nextRegion = selectedCountry && selectedProvince ? selectedProvince : null

        const usernameChanged = nextUsername !== (userData?.username?.trim() ?? "")
        const countryChanged = nextCountry !== (userData?.main_location ?? null)
        const regionChanged = nextRegion !== (userData?.secondary_location ?? null)

        if (!usernameChanged && !countryChanged && !regionChanged) {
            navigation.goBack()
            return
        }

        try {
            await updateProfile({
                username: data.username,
                main_location: selectedCountry ? selectedCountry.name : null,
                secondary_location: selectedCountry && selectedProvince ? selectedProvince : null
            })

            if (reloadUser) {
                await reloadUser()
            }

            navigation.goBack()
        } catch (e: any) {
            if (e?.code === "auth/username-already-in-use") {
                setSubmitError(t("auth_error_username_in_use"))
            } else {
                setSubmitError(t("error_update_profile"))
                Alert.alert(t("save_error"))
            }
        }
    }

    if (loading) return <LoadingSplash />

    return (
        <Container>
            <Comeback handleBack={() => navigation.goBack()} t={t} />

            <FormProfile
                control={control}
                errors={errors}
                handleSubmit={handleSubmit}
                isSubmitting={isSubmitting}
                onSubmit={onSubmit}
                t={t}
                isLoggingOut={isLoggingOut}
                selectedCountry={selectedCountry}
                setCountryModalVisible={setCountryModalVisible}
                setLogoutModalVisible={setLogoutModalVisible}
                cooldowns={cooldowns}
                isUsernameDisabled={isUsernameDisabled}
                isCountryDisabled={isCountryDisabled}
                isRegionDisabled={isRegionDisabled}
                selectedProvince={selectedProvince}
                setProvinceModalVisible={setProvinceModalVisible}
                submitError={submitError}
            />

            <SelectMainLocation
                countryModalVisible={countryModalVisible}
                handleSelectCountry={handleSelectCountry}
                selectedCountry={selectedCountry}
                setCountryModalVisible={setCountryModalVisible}
                t={t}
            />

            <SelectSecondaryLocation
                provinceModalVisible={provinceModalVisible}
                provinces={provinces}
                selectedProvince={selectedProvince}
                setProvinceModalVisible={setProvinceModalVisible}
                setSelectedProvince={setSelectedProvince}
                t={t}
            />

            <ModalLogout
                handleConfirmLogout={handleConfirmLogout}
                isLoggingOut={isLoggingOut}
                logoutModalVisible={logoutModalVisible}
                setLogoutModalVisible={setLogoutModalVisible}
                t={t}
            />
        </Container>
    )
}

export default ProfileEditScreen