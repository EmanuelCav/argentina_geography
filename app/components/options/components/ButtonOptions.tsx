import { memo } from 'react'
import { Pressable, Text } from 'react-native'

import { ButtonOptionsPropsType } from '../../../types/settings.types'

import { optionStyle } from '../../../styles/options.styles'

const ButtonOptions = memo(({ value, onPress, amountOptions }: ButtonOptionsPropsType) => {
    return (
        <Pressable
            style={({ pressed }) => [
                {
                    backgroundColor: pressed
                        ? '#32b2c2'
                        : value === amountOptions
                            ? '#00ACC1'
                            : '#ffffff',
                },
                optionStyle.buttonOption
            ]}
            onPress={() => onPress(value)}
        >
            <Text style={value === amountOptions
                ? optionStyle.textButtonOption
                : optionStyle.textButtonOptionNotSelected}>
                {value}
            </Text>
        </Pressable>
    )
})

export default ButtonOptions