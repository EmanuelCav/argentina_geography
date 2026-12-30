import { View } from 'react-native'

import ActionCategory from './components/ActionCategory'

import { ActionsCategoriesPropsType } from '../../types/categories.types'

import { categoriesStyle } from '../../styles/categories.styles'

const ActionsCategories = ({ categoryAllAction, t }: ActionsCategoriesPropsType) => {

  const changeAllCategory = (isSelect: boolean) => {
    categoryAllAction!(isSelect)
  }

  return (
    <View style={categoriesStyle.containerActionsCategories}>
      <ActionCategory text={t("selectAll")} changeAllCategory={changeAllCategory} isSelect={true} />
      <ActionCategory text={t("removeAll")} changeAllCategory={changeAllCategory} isSelect={false} />
    </View>
  )
}

export default ActionsCategories