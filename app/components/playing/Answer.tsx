import { memo } from 'react';
import { Text, Pressable, View } from 'react-native'

import { playingStyles } from '../../styles/playing.styles'

import ResponseAnswer from './components/answer/ResponseAnswer'

import { AnswerPropsType } from '../../types/game.types'

const Answer = memo(({ answer, correctAnswer, continueGame, t }: AnswerPropsType) => {
    return (
        <Pressable style={[playingStyles.containerAnswer, {
            borderColor: answer ? '#02c028' : '#ff0000',
            borderWidth: 2,
            borderStyle: 'solid'
        }]} onPress={continueGame}>
            <ResponseAnswer answer={answer} t={t} />
            <Text style={[playingStyles.textAnswer, {
                color: answer ? '#02c028' : '#ff0000',
                fontFamily: 'Inter-Bold'
            }]}>{t("touchToContinue")}</Text>
            {
                !answer &&
                <View>
                    <Text style={[playingStyles.textAnswer, {
                        color: answer ? '#02c028' : '#ff0000',
                    }]}>
                        {t("correctAnswer")}:
                    </Text>
                    <Text style={[playingStyles.textAnswer, {
                        color: answer ? '#02c028' : '#ff0000',
                    }]}>
                        {t(correctAnswer, { defaultValue: correctAnswer })}
                    </Text>
                </View>
            }
        </Pressable>
    )
})

export default Answer