import { Modal, Pressable, Text, TouchableOpacity, View } from "react-native"

import { profileEditStyles } from "../../styles/profileEdit.styles"

import { ModalLogoutPropsType } from "../../types/profileEdit.types"

const ModalLogout = ({ logoutModalVisible, isLoggingOut, setLogoutModalVisible, handleConfirmLogout, t }: ModalLogoutPropsType) => {
    return (
        <Modal
            visible={logoutModalVisible}
            transparent
            animationType="fade"
            onRequestClose={() => {
                if (!isLoggingOut) setLogoutModalVisible(false)
            }}
        >
            <Pressable
                style={profileEditStyles.modalBackdrop}
                onPress={() => {
                    if (!isLoggingOut) setLogoutModalVisible(false)
                }}
            >
                <Pressable style={profileEditStyles.modalCard} onPress={() => { }}>
                    <Text style={profileEditStyles.modalTitle}>
                        {t("logout")}
                    </Text>
                    <Text style={profileEditStyles.modalMessage}>
                        {t("logout_confirm_message")}
                    </Text>

                    <View style={profileEditStyles.modalActions}>
                        <TouchableOpacity
                            style={profileEditStyles.cancelButton}
                            onPress={() => setLogoutModalVisible(false)}
                            disabled={isLoggingOut}
                            activeOpacity={0.8}
                        >
                            <Text style={profileEditStyles.cancelButtonText}>
                                {t("cancel").charAt(0).toUpperCase() + t("cancel").slice(1).toLowerCase()}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={profileEditStyles.confirmLogoutButton}
                            onPress={handleConfirmLogout}
                            disabled={isLoggingOut}
                            activeOpacity={0.8}
                        >
                            <Text style={profileEditStyles.confirmLogoutButtonText}>
                                {t("logout")}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Pressable>
        </Modal>
    )
}

export default ModalLogout