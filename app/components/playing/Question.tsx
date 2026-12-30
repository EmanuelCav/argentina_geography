import { memo } from 'react'
import { View, Text } from 'react-native'
import { Image } from 'expo-image'

import { QuestionPropsType } from '../../types/game.types'

import { playingStyles } from '../../styles/playing.styles'

const Question = memo(({ question, t }: QuestionPropsType) => {
    return (
        <View style={[playingStyles.containerQuestion, {
            backgroundColor:
                (question.question === "¿Qué bandera se encuentra en la imagen?" || question.question === "¿Qué escudo se encuentra en la imagen?" || question.question === "¿Dónde nos encontramos?") ? "#494949" : "#00ACC1"
        }]}>
            <View style={playingStyles.containerMainQuestion}>
                <Text style={playingStyles.textQuestion}>
                    {t(question.question, { defaultValue: question.question })}
                </Text>
            </View>
            {
                question.image ? (
                    <View style={playingStyles.containerImageQuestion}>
                        <Image
                            source={{ uri: question.image }}
                            contentFit="contain"
                            cachePolicy="disk"
                            style={playingStyles.imageQuestion}
                        />
                    </View>
                ) : (
                    <View style={playingStyles.containerImageQuestion}>
                        <Text style={playingStyles.textQuestionText}>
                            {t(question.text!, { defaultValue: question.text })}
                        </Text>
                    </View>
                )
            }
        </View>
    )
})

export default Question