import { Text, View, Image } from 'react-native'

import { tentStyle } from '../../styles/tent.styles'

const HeaderTent = ({ t }: { t: (scope: string, options?: Record<string, any>) => string }) => {
    return (
        <View style={tentStyle.containerHeaderTent}>
            <View style={tentStyle.containerEventTitle}>
                <Image alt='Icon' source={require('../../../assets/imagen.png')} resizeMode='contain' style={tentStyle.imageTitleTent} />
            </View>
            <View style={tentStyle.containerEventTitle}>
                <Text style={tentStyle.textTitleTent}>{t("tent")}</Text>
            </View>
        </View>
    )
}

export default HeaderTent