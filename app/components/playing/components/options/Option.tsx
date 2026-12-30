import { memo } from 'react'
import { Text, Pressable } from 'react-native'

import { playingStyles } from '../../../../styles/playing.styles'

import { OptionPropsType } from '../../../../types/game.types'

const Option = memo(({ option, nextQuestion, disabled, t }: OptionPropsType) => {

    return (
        <Pressable style={({ pressed }) => [
            {
                backgroundColor: pressed ? '#32b2c2' : `${disabled ? '#dddddd' : '#00ACC1'}`
            },
            playingStyles.containerOption]} onPress={() => nextQuestion(option)} disabled={disabled}>
            <Text adjustsFontSizeToFit style={playingStyles.textOption}>
                {t(option, { defaultValue: option })}
            </Text>
        </Pressable>
    )
})

export default Option