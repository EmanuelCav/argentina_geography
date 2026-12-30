import { ActivityIndicator, Text, View } from "react-native"
import { Ionicons } from "@expo/vector-icons"

import Profile from "../components/Profile"
import Information from "../components/Information"
import LoginInfo from "./components/LoginInfo"

import { generalStyles } from "../../styles/general.styles"
import { homeStyles } from "../../styles/home.styles"

import { UserCardPropsType } from "../../types/home.types"

const UserCard = ({ userData, loading = false, handleLogin, handleRegister, navigation, t, isConnection, canConfigProfile }: UserCardPropsType) => {
    return (
        <View style={generalStyles.containerUserCard}>
            {loading ? (
                <View style={generalStyles.containCenter}>
                    <ActivityIndicator size="large" color="#ffffff" />
                </View>
            ) : isConnection ? (
                userData ? (
                    <>
                        <Profile navigation={navigation} userData={userData} canConfigProfile={canConfigProfile} />
                        <Information t={t} userData={userData} />
                    </>
                ) : (
                    <LoginInfo
                        handleLogin={handleLogin}
                        handleRegister={handleRegister}
                        t={t}
                    />
                )
            ) : (
                <View style={generalStyles.containCenter}>
                    <Ionicons
                        name="cloud-offline-outline"
                        size={20}
                        color="#ffffff"
                        style={{ marginRight: 8 }}
                    />
                    <Text style={homeStyles.textWithoutConnectionMode}>
                        {t("mode_internet")}
                    </Text>
                </View>
            )}
        </View>
    )
}

export default UserCard