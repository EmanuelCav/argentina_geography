import { View } from 'react-native'

import ElementTent from './components/ElementTent'

import { MenuStorePropsType } from '../../types/tent.types';

import { tentStyle } from '../../styles/tent.styles';

const MenuTent = ({ elements, handleBuy, isAdd, t }: MenuStorePropsType) => {

    return (
        <View style={tentStyle.containerMenuTent}>
            {
                elements.map((element, index) => {
                    return <ElementTent handleBuy={handleBuy} element={element} isAdd={isAdd} index={index} t={t} key={element.id} />
                })
            }
        </View>
    )
}

export default MenuTent