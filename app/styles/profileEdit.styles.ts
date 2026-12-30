import { StyleSheet } from "react-native";

export const profileEditStyles = StyleSheet.create({

    screenBody: {
        flex: 1,
        justifyContent: "space-between"
    },

    scrollArea: {
        flex: 1
    },

    scrollContent: {
        paddingBottom: 24,
        gap: 8
    },

    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginVertical: 14,
        gap: 12
    },

    title: {
        flex: 1,
        fontSize: 20,
        fontFamily: 'Inter-Medium',
        color: "#00ACC1"
    },

    logoutIconButton: {
        padding: 8,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: "#FF6B6B",
        backgroundColor: "rgba(255, 107, 107, 0.12)"
    },

    label: {
        fontSize: 14,
        fontFamily: 'Inter-Medium',
        color: "#00ACC1",
        marginTop: 8
    },

    input: {
        padding: 12,
        backgroundColor: "#ffffff",
        borderColor: "#00ACC1",
        borderWidth: 2,
        borderStyle: "solid",
        fontSize: 16,
        borderRadius: 7,
        color: "#00ACC1",
        width: '100%'
    },

    errorText: {
        color: "#FF0000",
        fontSize: 13
    },

    selectorButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderWidth: 2,
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderColor: "#00ACC1",
        backgroundColor: "#FFFFFF"
    },

    selectorButtonDisabled: {
        borderColor: "#35656B",
        opacity: 0.6
    },

    selectorLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10
    },

    selectorValue: {
        fontSize: 15,
        color: "#00ACC1"
    },

    placeholderText: {
        fontSize: 15,
        color: "#96C2C7"
    },

    disabledText: {
        color: "#78A1A6"
    },

    flagThumb: {
        width: 28,
        height: 20,
        borderRadius: 4,
        borderColor: "#dcdcdc",
        borderWidth: 1
    },

    modalBackdrop: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.45)",
        justifyContent: "center",
        padding: 20
    },

    modalCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        padding: 16,
        maxHeight: "70%"
    },

    modalTitle: {
        fontSize: 17,
        fontFamily: "Inter-Medium",
        color: "#1E1E2C",
        marginBottom: 12
    },

    modalItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderRadius: 8
    },

    modalItemSelected: {
        backgroundColor: "#F2F0FF"
    },

    modalItemText: {
        fontSize: 15,
        color: "#1E1E2C"
    },

    logoutButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        marginTop: 18,
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: "#FF6B6B",
        backgroundColor: "rgba(255, 107, 107, 0.1)"
    },

    logoutButtonText: {
        fontSize: 15,
        fontFamily: "Inter-SemiBold",
        color: "#FF6B6B"
    },

    modalMessage: {
        fontSize: 15,
        color: "#4A4A68",
        marginBottom: 18,
        lineHeight: 21
    },

    modalActions: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: 'center',
        width: '100%'
    },

    cancelButton: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: "#EFEFF6",
        width: '45%'
    },

    cancelButtonText: {
        fontSize: 14,
        fontFamily: "Inter-SemiBold",
        textAlign: 'center'
    },

    confirmLogoutButton: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: "#ff0000",
        width: '45%'
    },

    confirmLogoutButtonText: {
        fontSize: 14,
        fontFamily: "Inter-SemiBold",
        color: "#FFFFFF",
        textAlign: 'center'
    }

})