import { memo } from 'react'
import { Text, Pressable } from 'react-native'

import { playingStyles } from '../../../../styles/playing.styles'

import { OptionPropsTypes } from '../../../../types/props.types'

const Option = memo(({ option, nextQuestion, disabled }: OptionPropsTypes) => {

    return (
        <Pressable style={({ pressed }) => [
            {
                backgroundColor: pressed ? '#00ACC1' : `${disabled ? '#dddddd' : '#00ACC1'}`
            },
            playingStyles.containerOption]} onPress={() => nextQuestion(option)} disabled={disabled}>
            <Text adjustsFontSizeToFit style={playingStyles.textOption}>{option}</Text>
        </Pressable>
    )
})

export default Option