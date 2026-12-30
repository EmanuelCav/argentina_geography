import { Text, View, TouchableOpacity } from 'react-native'

import { WarningEmailPropsType } from '../../types/home.types'

import { homeStyles } from '../../styles/home.styles'

const WarningEmail = ({ isConnection, t, handleResendEmail }: WarningEmailPropsType) => {
    return (
        <View style={homeStyles.warningBox}>
            <Text style={homeStyles.warningTitle}>
                {t("unverified_banner_title")}
            </Text>
            <Text style={homeStyles.warningText}>
                {t("unverified_banner_text")}
            </Text>

            {
                isConnection && (
                    <View style={homeStyles.warningActions}>
                        <TouchableOpacity onPress={handleResendEmail} style={homeStyles.warningBtnOutline}>
                            <Text style={homeStyles.warningBtnOutlineText}>
                                {t("resend_email")}
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}
        </View>
    )
}

export default WarningEmail