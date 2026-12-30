import { TextInput, TouchableOpacity, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

import { authStyles } from '../../styles/auth.styles'

import { PasswordInputPropsType } from '../../types/auth.types'

const PasswordInput = ({ showPassword, setShowPassword, setPassword, password, placeholder, editable }: PasswordInputPropsType) => {

    return (
        <View style={authStyles.inputContainer}>
            <TextInput
                style={authStyles.inputWithIcon}
                placeholder={placeholder}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                editable={editable}
                value={password}
                onChangeText={setPassword}
                placeholderTextColor={"#00ACC1"}
            />

            <TouchableOpacity
                disabled={!editable}
                onPress={() => setShowPassword(!showPassword)}
            >
                <Ionicons
                    name={showPassword ? "eye-off" : "eye"}
                    size={22}
                    color="#00ACC1"
                />
            </TouchableOpacity>
        </View>
    )
}

export default PasswordInput