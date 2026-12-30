import { memo } from "react";
import { Text, Pressable, View } from "react-native";
import Checkbox from "expo-checkbox";

import { CategoryPropsType } from "../../../types/categories.types";

import { categoriesStyle } from "../../../styles/categories.styles";

const Category = memo(({
    category,
    isSelected,
    handleTopicSelect,
    checkboxPadding,
    t,
}: CategoryPropsType) => {
    return (
        <Pressable
            style={({ pressed }) => [
                {
                    backgroundColor: pressed ? "#32b2c2" : "#00ACC1",
                },
                categoriesStyle.containerCategory,
            ]}
            onPress={() => handleTopicSelect?.(category)}
        >
            <View style={{ width: '90%' }}>
                <Text
                    adjustsFontSizeToFit
                    style={categoriesStyle.categoryText}
                >
                    {t(category.category, {
                        defaultValue: category.category,
                    })}
                </Text>
            </View>

            <Checkbox
                value={isSelected}
                style={{ padding: checkboxPadding }}
                onValueChange={() => handleTopicSelect?.(category)}
                color="#54e0f0"
            />
        </Pressable>
    );
});

export default Category;