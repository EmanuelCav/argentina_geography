import { Text, View } from "react-native"
import { Ionicons } from "@expo/vector-icons"

import { InformationPropsType } from "../../types/home.types"

import { homeStyles } from "../../styles/home.styles"

const Information = ({ userData, t }: InformationPropsType) => {

    const streakDays = userData?.streak_days ?? 0
    const points = userData?.score ?? 0

    const locationParts = [
        userData?.secondary_location?.trim(),
        userData?.main_location?.trim()
    ].filter((part): part is string => Boolean(part))

    const locationText = locationParts.join(", ")

    return (
        <View style={homeStyles.containerInformation}>
            {locationText.length > 0 && (
                <View style={homeStyles.row}>
                    <Ionicons name="location-sharp" size={18} color="#FFFFFF" />
                    <Text style={homeStyles.label}>
                        {locationText}
                    </Text>
                </View>
            )}

            <View style={homeStyles.row}>
                <Ionicons name="flame" size={18} color="#F98F1D" />
                <Text style={homeStyles.label}>
                    {t("streak_days")}: {streakDays}
                </Text>
            </View>

            <View style={homeStyles.row}>
                <Ionicons name="flash" size={18} color="#F98F1D" />
                <Text style={homeStyles.label}>
                    {t("points")}: {points} xp
                </Text>
            </View>
        </View>
    )
}

export default Information