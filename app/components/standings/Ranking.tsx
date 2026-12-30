import { useCallback } from "react"
import { FlatList, Text, View } from "react-native"

import RankingUser from "./components/RankingUser"
import ArrowPagination from "./components/ArrowPagination"

import { RankingPropsType } from "../../types/standings.types"
import { RankingUserItem } from "../../interface/User"

import { standingsStyles } from "../../styles/standings.styles"

const ITEM_HEIGHT = 60
export const PAGE_SIZE = 10

const Ranking = ({ usersRanking, page, totalPages, period, onPrevPage, onNextPage, t, handleSelectUser, currentUserId, onFirstPage, onLastPage }: RankingPropsType) => {

  const getPointsForPeriod = useCallback(
    (user: RankingUserItem) => {
      if (period === "month") return user.monthly_points ?? 0
      if (period === "today") return user.daily_points ?? 0
      return user.score ?? 0
    },
    [period]
  )

  const renderItem = useCallback(
    ({ item, index }: { item: RankingUserItem; index: number }) => {
      const itemUserId = item.uid || item.id
      const isCurrentUser = Boolean(currentUserId && itemUserId === currentUserId)

      return (
        <RankingUser
          item={item}
          rankNumber={page * PAGE_SIZE + index + 1}
          points={getPointsForPeriod(item)}
          isCurrentUser={isCurrentUser}
          onPress={handleSelectUser}
        />
      )
    },
    [page, getPointsForPeriod, handleSelectUser, currentUserId]
  )

  const keyExtractor = useCallback(
    (item: RankingUserItem, index: number) => item.id || item.uid || String(index),
    []
  )

  const getItemLayout = useCallback(
    (_: ArrayLike<RankingUserItem> | null | undefined, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index
    }),
    []
  )

  const canGoFirst = page > 0
  const canGoPrev = page > 0
  const canGoNext = page + 1 < totalPages
  const canGoLast = page + 1 < totalPages

  if (usersRanking.length === 0) {
    return <View style={standingsStyles.containerRankingNoUsers}>
      <Text style={standingsStyles.textRankingNoUsers}>
        {t("no_users_ranking")}
      </Text>
    </View>
  }

  return (
    <View style={standingsStyles.containerRanking}>
      <FlatList
        data={usersRanking}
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

export default Ranking
