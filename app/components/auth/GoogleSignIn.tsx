import { ActivityIndicator, Pressable, Text } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

import { GoogleSignInPropsType } from '../../types/auth.types'

import { authStyles } from '../../styles/auth.styles'

import { useGoogleAuth } from '../../providers/googleAuth'

const GoogleSignIn = ({ t, isSubmitting, helps, onSuccess, onLoadingChange, setHelpsAction }: GoogleSignInPropsType) => {

    const { handleGoogleSignIn, loadingGoogle } = useGoogleAuth()
    const isDisabled = isSubmitting || loadingGoogle

    return (
        <Pressable
            style={({ pressed }) => [
                {
                    backgroundColor: pressed ? "#dddddd" : "#ffffff",
                    opacity: isDisabled ? 0.7 : pressed ? 0.8 : 1,
                },
                authStyles.googleButton
            ]}
            onPress={() => handleGoogleSignIn(helps, { onSuccess, onLoadingChange, setHelpsAction })}
            disabled={isDisabled}
        >
            {loadingGoogle ? (
                <ActivityIndicator size="small" color="#00ACC1" />
            ) : (
                <>
                    <Ionicons name="logo-google" size={20} color="#00ACC1" />
                    <Text style={authStyles.googleText}>{t("continue_google")}</Text>
                </>
            )}
        </Pressable>
    )
}

export default GoogleSignIn