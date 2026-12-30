import { useCallback } from 'react'
import { FlatList, Text, View } from 'react-native'

import Statistic from './components/Statistic'

import { ICategory } from '../../interface/Game'
import { BodyStatisticsPropsType } from '../../types/statistics.types'

import { statisticsStyles } from '../../styles/statistics.styles'

const BodyStatistics = ({ categories, t }: BodyStatisticsPropsType) => {

    const keyExtractor = useCallback(
        (item: ICategory, index: number) => `${item.category}_${index}`,
        []
    )

    const renderItem = useCallback(
        ({ item }: { item: ICategory }) => <Statistic category={item} t={t} />,
        [t]
    )

    if (!categories || categories.length === 0) {
        return (
            <View style={statisticsStyles.statisticsListEmpty}>
                <Text style={statisticsStyles.textStatisticsListEmpty}>
                    {t("empty_statistics")}
                </Text>
            </View>
        )
    }

    return (
        <View style={statisticsStyles.containerBodyStatistics}>
            <FlatList
                data={categories}
                keyExtractor={keyExtractor}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                windowSize={5}
            />
        </View>
    )
}

export default BodyStatistics