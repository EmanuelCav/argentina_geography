import { View, Text, Pressable } from "react-native"
import { Ionicons } from "@expo/vector-icons"

import { standingsStyles } from "../../styles/standings.styles"

import { HeaderStandingsPropsType, RankingViewMode } from "../../types/standings.types"

const VIEW_MODE_ICON: Record<RankingViewMode, keyof typeof Ionicons.glyphMap> = {
    users: "earth",
    main_location: "location",
    secondary_location: "people",
}

const HeaderStandings = ({ userPosition, viewMode, onCycleViewMode, t }: HeaderStandingsPropsType) => {
    return (
        <View style={standingsStyles.containerHeaderStandings}>
            <Text style={standingsStyles.headerText}>
                {userPosition !== null
                    ? `${t("user_ranking_position")}: ${userPosition}°`
                    : t("no_ranking")}
            </Text>

            <Pressable
                onPress={onCycleViewMode}
                hitSlop={10}
                style={({ pressed }) => ({
                    opacity: pressed ? 0.6 : 1,
                    padding: 4,
                })}
            >
                <Ionicons
                    name={VIEW_MODE_ICON[viewMode]}
                    size={24}
                    color="#00ACC1"
                />
            </Pressable>
        </View>
    )
}

export default HeaderStandings