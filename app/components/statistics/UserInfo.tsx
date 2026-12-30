import { View } from "react-native"

import Profile from "../components/Profile"
import Information from "../components/Information"

import { UserInfoPropsType } from "../../types/statistics.types"

import { generalStyles } from "../../styles/general.styles"

const UserInfo = ({ navigation, userData, t, canConfigProfile }: UserInfoPropsType) => {
    return (
        <View style={generalStyles.containerUserCard}>
            <Profile navigation={navigation} userData={userData} canConfigProfile={canConfigProfile} />
            <Information t={t} userData={userData} />
        </View>
    )
}

export default UserInfo