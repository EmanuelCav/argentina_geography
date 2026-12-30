import { Text, View, Pressable } from "react-native"

import { standingsStyles } from "../../styles/standings.styles"

import { DateRankingTabsPropsType, RankingPeriod } from "../../types/standings.types"

const TABS: RankingPeriod[] = ["total", "month", "today"]

const DateRankingTabs = ({ activeTab, onSelectTab, t }: DateRankingTabsPropsType) => {
  return (
    <View style={standingsStyles.containerDateRankingTabs}>
      {TABS.map((tab) => {
        const isActive = tab === activeTab
        return (
          <Pressable
            key={tab}
            onPress={() => onSelectTab(tab)}
            style={({ pressed }) => [
              standingsStyles.tabButton,
              isActive && standingsStyles.tabButtonActive,
              pressed && { opacity: 0.8 }
            ]}
          >
            <Text
              style={[
                standingsStyles.tabText,
                isActive && standingsStyles.tabTextActive
              ]}
            >
              {t(tab)}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}

export default DateRankingTabs