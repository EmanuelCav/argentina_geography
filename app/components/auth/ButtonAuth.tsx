import { ActivityIndicator, Pressable, Text } from 'react-native'

import { ButtonAuthPropsType } from '../../types/auth.types'

import { authStyles } from '../../styles/auth.styles'

const ButtonAuth = ({ buttonText, handleAuth, disabled, loading }: ButtonAuthPropsType) => {

    const isDisabled = disabled || loading

    return (
        <Pressable
            disabled={isDisabled}
            style={({ pressed }) => [
                {
                    backgroundColor: pressed ? '#32b2c2' : '#00ACC1',
                    opacity: isDisabled ? 0.65 : 1
                },
                authStyles.buttonAuth
            ]}
            onPress={handleAuth}
        >
            {loading ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
                <Text style={authStyles.textButtonAuth}>
                    {buttonText}
                </Text>
            )}
        </Pressable>
    )
}

export default ButtonAuth