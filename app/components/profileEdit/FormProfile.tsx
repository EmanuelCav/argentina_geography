import { useMemo } from 'react'
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Controller } from 'react-hook-form'

import ButtonAccept from '../components/ButtonAccept'

import { CooldownTime } from '../../interface/User'
import { FormProfilePropsType } from '../../types/profileEdit.types'

import { profileEditStyles } from '../../styles/profileEdit.styles'

const FormProfile = ({ t, isSubmitting, control, handleSubmit, onSubmit, errors, isLoggingOut, selectedProvince, submitError, setLogoutModalVisible,
    setCountryModalVisible, selectedCountry, isRegionDisabled, setProvinceModalVisible, cooldowns, isCountryDisabled, isUsernameDisabled }: FormProfilePropsType) => {

    const formatCooldown = (cooldown: CooldownTime | null): string | null => {
        if (!cooldown) return null

        if (cooldown.days > 0 && cooldown.hours > 0) {
            return t("cooldown_days_hours", {
                days: cooldown.days,
                hours: cooldown.hours
            })
        }

        if (cooldown.days > 0) {
            return t("cooldown_days", { count: cooldown.days })
        }

        return t("cooldown_hours", { count: cooldown.hours })
    }

    const hasProvinces = useMemo(() => {
        if (!selectedCountry) return true
        return selectedCountry.subdivision.length > 0
    }, [selectedCountry])

    return (
        <View style={profileEditStyles.screenBody}>
            <ScrollView
                style={profileEditStyles.scrollArea}
                contentContainerStyle={profileEditStyles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View style={profileEditStyles.headerRow}>
                    <Text style={profileEditStyles.title}>
                        {t("edit_profile")}
                    </Text>

                    <TouchableOpacity
                        style={profileEditStyles.logoutIconButton}
                        onPress={() => setLogoutModalVisible(true)}
                        activeOpacity={0.8}
                        disabled={isSubmitting || isLoggingOut}
                        accessibilityRole="button"
                        accessibilityLabel={t("logout")}
                    >
                        <Ionicons name="log-out-outline" size={20} color="#FF6B6B" />
                    </TouchableOpacity>
                </View>

                <Text style={profileEditStyles.label}>
                    {t("username")}
                </Text>
                <Controller
                    control={control}
                    name="username"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextInput
                            style={[
                                profileEditStyles.input,
                                isUsernameDisabled && profileEditStyles.selectorButtonDisabled
                            ]}
                            placeholder={t("username")}
                            autoCapitalize="none"
                            autoCorrect={false}
                            editable={!isUsernameDisabled}
                            value={value}
                            onBlur={onBlur}
                            onChangeText={onChange}
                            maxLength={16}
                            placeholderTextColor={"#00ACC1"}
                        />
                    )}
                />

                {cooldowns.username && (
                    <Text style={profileEditStyles.errorText}>
                        {formatCooldown(cooldowns.username)}
                    </Text>
                )}

                {errors.username && (
                    <Text style={profileEditStyles.errorText}>
                        {errors.username.message}
                    </Text>
                )}

                <Text style={profileEditStyles.label}>
                    {t("province")}
                </Text>
                <TouchableOpacity
                    style={[
                        profileEditStyles.selectorButton,
                        isCountryDisabled && profileEditStyles.selectorButtonDisabled
                    ]}
                    onPress={() => setCountryModalVisible(true)}
                    activeOpacity={0.8}
                    disabled={isCountryDisabled}
                >
                    {selectedCountry ? (
                        <View style={profileEditStyles.selectorLeft}>
                            <Image
                                source={selectedCountry.flag}
                                style={profileEditStyles.flagThumb}
                                resizeMode="cover"
                            />
                            <Text style={profileEditStyles.selectorValue}>
                                {selectedCountry.name}
                            </Text>
                        </View>
                    ) : (
                        <Text style={profileEditStyles.placeholderText}>
                            {t("select_province")}
                        </Text>
                    )}
                    <Ionicons name="chevron-down" size={20} color="#00ACC1" />
                </TouchableOpacity>

                {cooldowns.country && (
                    <Text style={profileEditStyles.errorText}>
                        {formatCooldown(cooldowns.country)}
                    </Text>
                )}

                {
                    hasProvinces &&
                    <>

                        <Text style={profileEditStyles.label}>
                            {t("region_province")}
                        </Text>
                        <TouchableOpacity
                            style={[
                                profileEditStyles.selectorButton,
                                isRegionDisabled && profileEditStyles.selectorButtonDisabled
                            ]}
                            onPress={() => {
                                if (!isRegionDisabled) {
                                    setProvinceModalVisible(true)
                                }
                            }}
                            activeOpacity={0.8}
                            disabled={isRegionDisabled}
                        >
                            <Text
                                style={[
                                    selectedProvince ? profileEditStyles.selectorValue : profileEditStyles.placeholderText,
                                    isRegionDisabled && profileEditStyles.disabledText
                                ]}
                            >
                                {selectedProvince}
                            </Text>
                            <Ionicons
                                name="chevron-down"
                                size={20}
                                color={isRegionDisabled ? "#568389" : "#00ACC1"}
                            />
                        </TouchableOpacity>

                        {cooldowns.province && (
                            <Text style={profileEditStyles.errorText}>
                                {formatCooldown(cooldowns.province)}
                            </Text>
                        )}

                    </>
                }

                {submitError && (
                    <Text style={profileEditStyles.errorText}>
                        {submitError}
                    </Text>
                )}

            </ScrollView>

            <ButtonAccept
                text={t("save")}
                handlePress={handleSubmit(onSubmit)}
                disabled={isSubmitting}
                loading={isSubmitting}
            />
        </View>
    )
}

export default FormProfile
