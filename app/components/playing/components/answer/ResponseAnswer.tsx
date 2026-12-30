import { View, Text, Dimensions } from 'react-native'
import { AntDesign } from '@expo/vector-icons'

import { ResponseAnswerPropsType } from '../../../../types/game.types'

import { playingStyles } from '../../../../styles/playing.styles'

const ResponseAnswer = ({ answer, t }: ResponseAnswerPropsType) => {
    return (
        <View style={playingStyles.containerResponseAnswer}>
            <AntDesign name={answer ? 'check-circle' : 'close-circle'} color={answer ? '#02c028' : '#ff0000'} size={Dimensions.get("window").height / 46} />
            <Text style={[playingStyles.textAnswer, {
                color: answer ? '#02c028' : '#ff0000',
                marginLeft: Dimensions.get("window").width / 60
            }]}>{answer ? `${t("correct")}` : `${t("incorrect")}`}</Text>
        </View>
    )
}

export default ResponseAnswer