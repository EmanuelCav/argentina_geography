import { ActivityIndicator, Pressable, Text, View } from 'react-native'

import { ButtonAcceptPropsType } from '../../types/props.types'

import { generalStyles } from '../../styles/general.styles'

const ButtonAccept = ({ text, handlePress, loading, disabled }: ButtonAcceptPropsType) => {
    return (
        <View style={generalStyles.containerButtonAccept}>
            <Pressable
                disabled={disabled}
                style={({ pressed }) => [
                    {
                        backgroundColor: pressed ? '#32b2c2' : '#00ACC1',
                        opacity: disabled ? .5 : 1
                    },
                    generalStyles.buttonAccept
                ]}
                onPress={handlePress}
            >
                {loading ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                    <Text style={generalStyles.textButtonAccept}>{text}</Text>
                )}
            </Pressable>
        </View>
    )
}

export default ButtonAccept