import { Pressable, Text } from "react-native"

import { BackPropsType } from "../../../../types/game.types"

import { playingStyles } from "../../../../styles/playing.styles"

const Back = ({ exit, t }: BackPropsType) => {
    return (
        <Pressable style={({ pressed }) => [
            {
                backgroundColor: pressed ? '#32b2c2' : '#00ACC1',
            },
            playingStyles.buttonHelp
        ]} onPress={() => exit(true)}>
            <Text style={playingStyles.helpText}>{t("exit")}</Text>
        </Pressable>
    )
}

export default Back