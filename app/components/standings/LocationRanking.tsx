import { useCallback } from "react"
import { FlatList, Text, View } from "react-native"

import RankingLocation from "./components/RankingLocation"
import ArrowPagination from "./components/ArrowPagination"

import { LocationRankingPropsType } from "../../types/standings.types"
import { RankingLocationItem } from "../../interface/User"

import { standingsStyles } from "../../styles/standings.styles"

const ITEM_HEIGHT = 60
const PAGE_SIZE = 10

const LocationRanking = ({ locationsRanking, page, totalPages, viewMode, onFirstPage, onPrevPage, onNextPage, onLastPage, t }: LocationRankingPropsType) => {

    const showFlag = viewMode === "main_location"

    const renderItem = useCallback(
        ({ item, index }: { item: RankingLocationItem; index: number }) => (
            <RankingLocation
                item={item}
                rankNumber={page * PAGE_SIZE + index + 1}
                showFlag={showFlag}
            />
        ),
        [page, showFlag]
    )

    const keyExtractor = useCallback(
        (item: RankingLocationItem, index: number) => `${item.main_location}_${index}`,
        []
    )

    const getItemLayout = useCallback(
        (_: ArrayLike<RankingLocationItem> | null | undefined, index: number) => ({
            length: ITEM_HEIGHT,
            offset: ITEM_HEIGHT * index,
            index,
        }),
        []
    )

    const canGoFirst = page > 0
    const canGoPrev = page > 0
    const canGoNext = page + 1 < totalPages
    const canGoLast = page + 1 < totalPages

    if (locationsRanking.length === 0) {
        return (
            <View style={standingsStyles.containerRankingNoUsers}>
                <Text style={standingsStyles.textRankingNoUsers}>
                    {t("no_users_ranking")}
                </Text>
            </View>
        )
    }

    return (
        <View style={standingsStyles.containerRanking}>
            <FlatList
                data={locationsRanking}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                windowSize={3}
                removeClippedSubviews={true}
                getItemLayout={getItemLayout}
                showsVerticalScrollIndicator={false}
            />

            {totalPages > 0 && (
                <ArrowPagination
                    canGoFirst={canGoFirst}
                    canGoLast={canGoLast}
                    canGoNext={canGoNext}
                    canGoPrev={canGoPrev}
                    onFirstPage={onFirstPage}
                    onLastPage={onLastPage}
                    onNextPage={onNextPage}
                    onPrevPage={onPrevPage}
                    page={page}
                    totalPages={totalPages}
                />
            )}
        </View>
    )
}

export default LocationRanking