import { View, Text, Pressable } from "react-native"

import { ChangeLanguageOptionsPropsType } from "../../types/settings.types"

import { optionStyle } from "../../styles/options.styles"

const ChangeLanguageOptions = ({ handleSelectLanguage, t, language }: ChangeLanguageOptionsPropsType) => {

    return (
        <View style={optionStyle.containerChangeLanguageOptions}>
            <Text style={optionStyle.titleLanguage}>
                {t("language")}:
            </Text>

            <Pressable style={({ pressed }) => [
                {
                    backgroundColor: pressed ? '#dddddd' : '#ffffff'
                },
                optionStyle.buttonOptionLanguage
            ]} onPress={handleSelectLanguage}>
                <Text style={optionStyle.textButtonOptionLanguage}>
                    {language.toUpperCase()}
                </Text>
            </Pressable>
        </View>
    )
}

export default ChangeLanguageOptions