import { Text, TouchableOpacity, View } from 'react-native'

import { authStyles } from '../../styles/auth.styles'

import { SwitchAuthPropsType } from '../../types/auth.types'

const SwitchAuth = ({ handlePress, question, buttonText, isSubmitting }: SwitchAuthPropsType) => {
    return (
        <View style={authStyles.switchContainer}>
            <Text style={authStyles.switchText}>
                {question}
            </Text>

            <TouchableOpacity onPress={handlePress} disabled={isSubmitting}>
                <Text style={authStyles.switchAction}>
                    {buttonText}
                </Text>
            </TouchableOpacity>
        </View>
    )
}

export default SwitchAuth