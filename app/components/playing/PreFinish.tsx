import { View, Text, Pressable, Modal } from 'react-native'

import { playingStyles } from '../../styles/playing.styles'
import { PreFinishPropsType } from '../../types/game.types'

const PreFinish = ({ preFinish, t }: PreFinishPropsType) => {
    return (
        <Modal
            visible
            transparent
            statusBarTranslucent
        >
            <Pressable style={playingStyles.containerPreFinish} onPress={preFinish}>
                <View style={playingStyles.containPreFinish}>
                    <Text style={playingStyles.textPreFinish}>{t("gamefinished")}</Text>
                    <Text style={playingStyles.textPreFinish}>{t("touchToContinue")}</Text>
                </View>
            </Pressable>
        </Modal>
    )
}

export default PreFinish