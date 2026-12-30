import { memo } from "react"
import { View, Text, Image } from "react-native"

import { RankingLocationPropsType } from "../../../types/standings.types"

import { standingsStyles } from "../../../styles/standings.styles"

import { MAIN_LOCATION_FLAGS } from "../../../utils/data"

const RankingLocation = memo(({ item, rankNumber, showFlag }: RankingLocationPropsType) => {

    const flagSource = item.main_location
        ? MAIN_LOCATION_FLAGS[item.main_location] ?? MAIN_LOCATION_FLAGS["Argentina"]
        : MAIN_LOCATION_FLAGS["Argentina"]

    return (
        <View style={standingsStyles.containRankingUser}>
            <View style={standingsStyles.containPosition}>
                <View style={standingsStyles.positionWidth}>
                    <Text style={standingsStyles.position}>{rankNumber}</Text>
                </View>

                {showFlag && (
                    <Image
                        source={flagSource}
                        style={standingsStyles.flag}
                        resizeMode="cover"
                    />
                )}

                <Text style={standingsStyles.rankingUsername} numberOfLines={1}>
                    {item.main_location}
                </Text>
            </View>

            <Text style={standingsStyles.rankingUsername}>{item.points} XP</Text>
        </View>
    )
})

export default RankingLocation