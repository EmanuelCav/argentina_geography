import { View } from 'react-native'
import { useCallback } from 'react'

import ButtonMenu from './components/ButtonMenu'

import { homeStyles } from '../../styles/home.styles'

import { IButtonMenu } from '../../interface/Game';
import { MenuPropsType } from '../../types/home.types'
import { TopicsType } from '../../types/props.types';

const BUTTONS: IButtonMenu[] = [{
  text: "start",
  navigate: "Categories"
}, {
  text: "standings",
  navigate: "Standings"
}, {
  text: "statistics",
  navigate: "Statistics"
}, {
  text: "options",
  navigate: "Options"
}, {
  text: "tent",
  navigate: "Tent"
}]

const Menu = ({ navigation, isConnection, t }: MenuPropsType) => {

  const handlePress = useCallback((route: keyof TopicsType) => {
    navigation.navigate(route)
  }, [])

  return (
    <View style={homeStyles.containerMenu}>
      {
        BUTTONS.map((button) => {
          return <ButtonMenu button={button} handlePress={handlePress}
            disabled={button.text === "standings" && !isConnection} t={t} key={button.text} />
        })
      }
    </View>
  )
}

export default Menu