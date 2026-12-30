import { memo, useCallback } from "react"
import { View, Text, Image, TouchableOpacity } from "react-native"

import { RankingUserPropsType } from "../../../types/standings.types"

import { standingsStyles } from "../../../styles/standings.styles"

import { MAIN_LOCATION_FLAGS } from "../../../utils/data"

const RankingUser = memo(({ item, rankNumber, points, isCurrentUser = false, onPress }: RankingUserPropsType) => {

  const flagSource = item.main_location ? MAIN_LOCATION_FLAGS[item.main_location] : MAIN_LOCATION_FLAGS["Argentina"]

  const handlePress = useCallback(() => {
    if (isCurrentUser) return
    onPress(item)
  }, [isCurrentUser, item, onPress])

  return (
    <TouchableOpacity
      style={[
        standingsStyles.containRankingUser,
        isCurrentUser && standingsStyles.containRankingUserCurrent
      ]}
      onPress={handlePress}
      disabled={isCurrentUser}
      activeOpacity={isCurrentUser ? 1 : 0.7}
    >
      <View style={standingsStyles.containPosition}>
        <View style={standingsStyles.positionWidth}>
          <Text style={standingsStyles.position}>{rankNumber}</Text>
        </View>

        <Image
          source={flagSource}
          style={standingsStyles.flag}
          resizeMode="cover"
        />

        <Text style={standingsStyles.rankingUsername} numberOfLines={1}>
          {item.username}
        </Text>
      </View>

      <Text style={standingsStyles.rankingUsername}>{points} XP</Text>
    </TouchableOpacity>
  )
})

export default RankingUser