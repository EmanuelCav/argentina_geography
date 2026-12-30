import { View, Text } from 'react-native'

import { StatisticsFinishPropsType } from '../../../../types/game.types'

import { playingStyles } from '../../../../styles/playing.styles'

import { formatTime } from '../../../../helper/playing'

const StatisticsFinish = ({ seconds, questions, corrects, t, earnedPoints, isNewRecord, user, isConnectionPlaying }: StatisticsFinishPropsType) => {
    return (
        <View style={playingStyles.containerStatisticsFinish}>
            <Text style={playingStyles.textPreFinish}>
                {t("amountQuestionsStatistic")}: {questions}
            </Text>

            <Text style={playingStyles.textPreFinish}>
                {t("correctsAnswer")}: {corrects}
            </Text>

            <Text style={playingStyles.textPreFinish}>
                {t("time")}: {formatTime(seconds)}
            </Text>

            {
                isConnectionPlaying && user &&
                <>
                    <Text style={playingStyles.textPreFinish}>
                        {t("pointsEarned")}: +{earnedPoints} xp
                    </Text>

                    {
                        isNewRecord && (
                            <Text style={playingStyles.textPreFinish}>
                                {t("newRecord")}
                            </Text>
                        )}
                </>
            }

        </View>
    )
}

export default StatisticsFinish