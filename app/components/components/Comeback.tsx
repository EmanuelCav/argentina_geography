import { View, Text, Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

import { ComebackPropsType } from '../../types/props.types'

import { generalStyles } from '../../styles/general.styles'

const Comeback = ({ handleBack, t }: ComebackPropsType) => {
  return (
    <View style={generalStyles.containerComeback}>
      <Pressable onPress={handleBack} style={{ alignSelf: 'flex-start' }}>
        {({ pressed }) => (
          <View
            style={[
              generalStyles.buttonComeback,
              { opacity: pressed ? 0.5 : 1 }
            ]}
          >
            <Ionicons name="arrow-back" size={24} color="#00ACC1" />
            <Text style={generalStyles.textComeback}>{t("return")}</Text>
          </View>
        )}
      </Pressable>
    </View>
  )
}

export default Comeback