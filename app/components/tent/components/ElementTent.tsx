import { Pressable, Text, View } from 'react-native'

import { ElementStorePropsType } from '../../../types/tent.types'

import { tentStyle } from '../../../styles/tent.styles'

const ElementTent = ({ element, handleBuy, index, isAdd, t }: ElementStorePropsType) => {

    if (index === 2 && !isAdd) return null

    return (
        <View style={tentStyle.containElement}>
            <Text style={tentStyle.titleElement}>{element.displayName}</Text>
            <Text style={tentStyle.priceElement}>{element.displayPrice}</Text>
            <Pressable onPress={() => handleBuy(element)} style={({ pressed }) => [
                {
                    backgroundColor: pressed ? '#32b2c2' : '#00ACC1',
                },
                tentStyle.buttonMenu]}>
                <Text style={tentStyle.buttonMenuText}>{t("buy")}</Text>
            </Pressable>
        </View>
    )
}

export default ElementTent