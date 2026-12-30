import { memo } from 'react';
import { View, Text } from 'react-native'

import { StatisticPropsType } from '../../../types/statistics.types';

import { statisticsStyles } from '../../../styles/statistics.styles'

const Statistic = memo(({ category, t }: StatisticPropsType) => {
    return (
        <View style={statisticsStyles.containerStatistic}>
            <Text style={statisticsStyles.categoryText}>{t(category.category, { defaultValue: category.category })}</Text>
            <Text style={statisticsStyles.statisticText}>{t("amountQuestionsStatistic")}: {category.questions}</Text>
            <Text style={statisticsStyles.statisticText}>
                {t("corrects")}: {category.corrects} ({category.questions > 0 ? ((100 * category.corrects) / category.questions).toFixed(2) : 0}%)
            </Text>
        </View>
    )
})

export default Statistic