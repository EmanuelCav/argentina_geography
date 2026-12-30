import { Pressable, Text, View, Modal } from "react-native"

import { ShowExitPropsType } from "../../types/game.types"

import { playingStyles } from "../../styles/playing.styles"

const ShowExit = ({ continueHome, setIsExit, t }: ShowExitPropsType) => {
    return (
        <Modal
            visible
            transparent
            animationType="fade"
            statusBarTranslucent
        >
            <View style={playingStyles.containerPreFinish}>
                <View style={playingStyles.containFinish}>
                    <Text style={playingStyles.textPreFinish}>
                        {t("sureExit")}
                    </Text>

                    <Pressable style={({ pressed }) => [{ backgroundColor: pressed ? '#32b2c2' : '#00ACC1', },
                    playingStyles.containerHelpsAdd]} onPress={continueHome}>
                        <Text style={playingStyles.textHelpGame}>
                            {t("exit").toUpperCase()}
                        </Text>
                    </Pressable>

                    <Pressable style={({ pressed }) => [{ backgroundColor: pressed ? '#32b2c2' : '#00ACC1', },
                    playingStyles.containerHelpsAdd]} onPress={() => setIsExit(false)}>
                        <Text style={playingStyles.textHelpGame}>
                            {t("cancel")}
                        </Text>
                    </Pressable>
                </View>
            </View>
        </Modal>
    )
}

export default ShowExit