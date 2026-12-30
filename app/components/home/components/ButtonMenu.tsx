import { Text, Pressable } from 'react-native'
import { memo } from 'react'

import { ButtonMenuPropsType } from '../../../types/home.types'

import { homeStyles } from '../../../styles/home.styles'

const ButtonMenu = memo(({ button, handlePress, disabled, t }: ButtonMenuPropsType) => {
  return (
    <Pressable onPress={() => handlePress(button.navigate)}
      disabled={disabled}
      style={({ pressed }) => [
        {
          backgroundColor: pressed ? '#32b2c2' : disabled ? '#dddddd' : '#00ACC1',
        }, homeStyles.buttonMenu]}>
      <Text style={homeStyles.buttonMenuText}>
        {t(button.text)}
      </Text>
    </Pressable>
  )
})

export default ButtonMenu