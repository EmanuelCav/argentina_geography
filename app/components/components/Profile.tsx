import { Image, Text, TouchableOpacity, View } from "react-native"
import { Ionicons } from "@expo/vector-icons"

import { ProfilePropsType } from "../../types/home.types"

import { homeStyles } from "../../styles/home.styles"

import { MAIN_LOCATION_FLAGS } from "../../utils/data"

const Profile = ({ navigation, userData, canConfigProfile }: ProfilePropsType) => {

    const flagSource = userData?.main_location ? MAIN_LOCATION_FLAGS[userData.main_location] : MAIN_LOCATION_FLAGS["Argentina"]

    const handleOpenSettings = () => {
        navigation.navigate("ProfileEdit")
    }

    return (
        <View style={homeStyles.containerProfile}>
            <View style={homeStyles.leftGroup}>
                <Image
                    source={flagSource}
                    style={homeStyles.flag}
                    resizeMode="cover"
                />
                <Text style={homeStyles.username} numberOfLines={1}>
                    {userData?.username}
                </Text>
            </View>
            {
                canConfigProfile &&
                <TouchableOpacity
                    onPress={handleOpenSettings}
                    style={homeStyles.settingsButton}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    accessibilityRole="button"
                    accessibilityLabel="Profile settings"
                >
                    <Ionicons name="settings-outline" size={22} color="#00ACC1" />
                </TouchableOpacity>
            }
        </View>
    )
}

export default Profile