import { View, Text } from 'react-native'

import { categoriesStyle } from '../../styles/categories.styles'

const TitleCategories = ({ t }: { t: (scope: string, options?: Record<string, any>) => string }) => {
  return (
    <View style={categoriesStyle.containerTitleCategories}>
      <Text style={categoriesStyle.textTitleCategories}>{t("titleCategories")}</Text>
    </View>
  )
}

export default TitleCategories