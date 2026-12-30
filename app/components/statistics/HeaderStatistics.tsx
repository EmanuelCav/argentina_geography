import { View, Text } from 'react-native'

import { HeaderStatisticsPropsType } from '../../types/statistics.types'

import { statisticsStyles } from '../../styles/statistics.styles'

import { totalCorrects, totalQuestions } from '../../helper/statistics'

const HeaderStatistics = ({ topics, t, record }: HeaderStatisticsPropsType) => {
    return (
        <View style={statisticsStyles.containerHeaderStatistics}>
            <Text style={statisticsStyles.categoryText}>{t("total")}</Text>
            <Text style={statisticsStyles.statisticText}>{t("amountQuestionsStatistic")}: {totalQuestions(topics)}</Text>
            <Text style={statisticsStyles.statisticText}>
                {t("corrects")}: {totalCorrects(topics)} ({totalQuestions(topics) > 0 ? ((100 * totalCorrects(topics)) / totalQuestions(topics)).toFixed(2) : 0}%)
            </Text>
            {
                record &&
                <Text style={statisticsStyles.statisticText}>
                    {t("record")}: {record} xp
                </Text>
            }
        </View>
    )
}

export default HeaderStatistics