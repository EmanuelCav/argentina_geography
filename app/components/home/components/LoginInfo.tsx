import { Pressable, Text, View } from 'react-native'

import { LoginInfoPropsType } from '../../../types/home.types'

import { homeStyles } from '../../../styles/home.styles'

const LoginInfo = ({ handleLogin, handleRegister, t }: LoginInfoPropsType) => {
    return (
        <View style={homeStyles.containUserCardLogin}>
            <Text style={homeStyles.textUserCardLogin}>
                {t("dont_account_title")}
            </Text>
            <Text style={homeStyles.textUserCardLogin}>
                {t("invite_login")}
            </Text>

            <View style={homeStyles.buttonsRowUserCard}>
                <Pressable
                    style={({ pressed }) => [
                        {
                            backgroundColor: pressed ? '#dddddd' : '#ffffff',
                        },
                        homeStyles.buttonUserCardLogin
                    ]}
                    onPress={handleLogin}
                >
                    <Text style={homeStyles.textButtonUserCardLogin}>
                        {t("login")}
                    </Text>
                </Pressable>

                <Pressable
                    style={({ pressed }) => [
                        {
                            backgroundColor: pressed ? '#dddddd' : '#ffffff',
                        },
                        homeStyles.buttonUserCardLogin
                    ]}
                    onPress={handleRegister}
                >
                    <Text style={homeStyles.textButtonUserCardLogin}>
                        {t("signUp")}
                    </Text>
                </Pressable>
            </View>
        </View>
    )
}

export default LoginInfo
