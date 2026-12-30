import { StyleSheet } from "react-native";

export const authStyles = StyleSheet.create({

    containerAuth: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        padding: 12
    },

    titleAuth: {
        fontSize: 18,
        fontFamily: 'Inter-SemiBold',
        color: "#00ACC1"
    },

    inputAuth: {
        padding: 12,
        borderColor: "#00ACC1",
        backgroundColor: "#ffffff",
        borderWidth: 2,
        borderStyle: "solid",
        fontSize: 16,
        borderRadius: 7,
        color: "#00ACC1",
        width: '100%'
    },

    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#ffffff",
        borderColor: "#00ACC1",
        borderWidth: 2,
        borderRadius: 7,
        paddingHorizontal: 10,
        width: "100%"
    },

    inputWithIcon: {
        flex: 1,
        paddingVertical: 12,
        fontSize: 16,
        color: "#00ACC1"
    },

    containInputsAuth: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16
    },

    passwordInput: {
        flex: 1,
        paddingVertical: 12
    },

    buttonAuth: {
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        padding: 12,
        borderRadius: 12
    },

    textButtonAuth: {
        color: "#ffffff",
        fontFamily: 'Inter-SemiBold',
        fontSize: 18
    },

    googleButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        borderWidth: 1,
        borderColor: "#ddd",
        paddingVertical: 12,
        borderRadius: 10,
        width: '100%'
    },

    googleText: {
        fontSize: 16,
        fontFamily: "Inter-SemiBold",
        color: "#00ACC1"
    },

    switchContainer: {
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: "center",
        gap: 16,
        width: '100%',
        marginTop: 25
    },

    switchText: {
        fontSize: 12,
        color: "#00ACC1"
    },

    switchAction: {
        fontSize: 14,
        fontFamily: 'Inter-SemiBold',
        color: "#00ACC1"
    },

    dividerContainer: {
        flexDirection: "row",
        alignItems: "center",
        width: "100%",
        gap: 10,
        marginVertical: 12,
    },

    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: "rgba(0, 172, 193, 0.35)"
    },

    dividerText: {
        color: "#00ACC1",
        fontSize: 13,
        textTransform: "lowercase"
    }

})