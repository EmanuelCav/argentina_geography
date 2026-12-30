import { Dimensions, StyleSheet } from "react-native";

export const homeStyles = StyleSheet.create({

    containerTitle: {
        height: '25%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%'
    },

    containerMenu: {
        flex: 1,
        justifyContent: 'space-evenly',
        alignItems: 'center',
        flexDirection: 'column'
    },

    buttonMenu: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 12,
        borderColor: '#ffffff',
        borderStyle: 'solid',
        borderWidth: 2,
        width: '66.66%',
        borderRadius: 7,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.29,
        shadowRadius: 4.65,
        elevation: 7,
    },

    buttonMenuText: {
        fontSize: 16,
        color: '#ffffff',
        fontFamily: 'Inter-Medium'
    },

    imageTitle: {
        height: '100%',
        width: '100%'
    },

    textTitle: {
        fontSize: Dimensions.get("window").height / 41,
        color: '#00ACC1',
        fontFamily: 'Inter-Medium',
        textAlign: 'center'
    },

    containerEventTitle: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: Dimensions.get("window").height / 37,
        width: '50%',
        height: '100%'
    },

    textWithoutConnection: {
        color: '#f00',
        fontSize: Dimensions.get("window").height / 49,
        textAlign: 'center'
    },

    textWithoutConnectionMode: {
        color: "#FFFFFF",
        fontSize: 18
    },

    containUserCardLogin: {
        width: '100%',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-around',
        height: '100%'
    },

    textUserCardLogin: {
        color: "#ffffff",
        fontSize: 14,
        textAlign: 'center'
    },

    buttonsRowUserCard: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly'
    },

    buttonUserCardLogin: {
        width: '45%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 7,
        borderRadius: 12
    },

    textButtonUserCardLogin: {
        color: "#00ACC1",
        fontFamily: 'Inter-Medium',
        fontSize: 14
    },

    warningBox: {
        backgroundColor: "#FFF4E5",
        borderColor: "#FFA726",
        borderWidth: 1,
        borderRadius: 10,
        padding: 12,
        marginBottom: 12
    },

    warningTitle: {
        fontFamily: "Inter-Medium",
        color: "#B25E00",
        marginBottom: 4
    },

    warningText: {
        color: "#663C00",
        fontSize: 13
    },

    warningActions: {
        flexDirection: "row",
        marginTop: 10
    },

    warningBtnOutline: {
        borderColor: "#B25E00",
        borderWidth: 1,
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 6
    },

    warningBtnOutlineText: {
        color: "#B25E00",
        fontSize: 12
    },

    containerProfile: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        paddingVertical: 6,
        paddingHorizontal: 10
    },

    leftGroup: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
        marginRight: 12
    },

    flag: {
        width: 28,
        height: 20,
        borderRadius: 4,
        marginRight: 10,
        borderColor: "#dcdcdc",
        borderWidth: 1
    },

    username: {
        fontSize: 16,
        fontFamily: "Inter-SemiBold",
        color: "#ffffff",
        flexShrink: 1
    },

    settingsButton: {
        padding: 6,
        borderRadius: 20,
        backgroundColor: "#ffffff"
    },

    containerInformation: {
        width: "100%",
        paddingHorizontal: 10,
        paddingTop: 6,
        gap: 6
    },

    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6
    },

    label: {
        fontSize: 15,
        color: "#FFFFFF"
    },

})