import { useState } from "react";
import { Dimensions, View, Text } from 'react-native'
import { AntDesign } from '@expo/vector-icons'

import { categoriesStyle } from '../../styles/categories.styles'

import { ICategory } from '../../interface/Game'
import { ShowCategoriesPropsType } from "../../types/props.types";

import Category from './components/Category'

const ShowCategories = ({ categories, categoryAction }: ShowCategoriesPropsType) => {

    const [min, setMin] = useState<number>(0)
    const [max, setMax] = useState<number>(8)

    const left = () => {
        if (min < 8) return

        setMin(prev => prev - 8)
        setMax(prev => prev - 8)
    }

    const rigth = () => {
        if (max >= categories.length) return

        setMin(prev => prev + 8)
        setMax(prev => prev + 8)
    }

    return (
        <View style={categoriesStyle.containerShowCategories}>
            <View style={categoriesStyle.containShowCategories}>
                {
                    categories.slice(min, max).map((category: ICategory) => {
                        return <Category category={category} categoryAction={categoryAction} key={category.category} />
                    })
                }
            </View>
            <View style={categoriesStyle.containerActionCategories}>
                <AntDesign name="caret-left" color={min < 8 ? '#88ccd1' : '#00ACC1'} size={Dimensions.get("window").height / 28} onPress={left} />
                <Text style={categoriesStyle.categoryTextAction}>{max / 8}/{Math.ceil(categories.length / (max - min))}</Text>
                <AntDesign name="caret-right" color={max >= categories.length ? '#88ccd1' : '#00ACC1'} size={Dimensions.get("window").height / 28} onPress={rigth} />
            </View>
        </View>
    )
}

export default ShowCategories