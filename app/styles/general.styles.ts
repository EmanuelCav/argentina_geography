import { Dimensions, StyleSheet } from "react-native";

export const generalStyles = StyleSheet.create({

    containerGeneral: {
        flex: 1,
        backgroundColor: '#B3E5FC'
    },

    containerNative: {
        height: '10%',
        width: '100%',
    },

    containCenter: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row'
    },

    containerUserCard: {
        height: '22%',
        backgroundColor: '#00ACC1',
        padding: 12,
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexDirection: 'column',
        borderRadius: 12,
        shadowColor: "#ffffff",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.29,
        shadowRadius: 4.65,
        elevation: 8,
    },

    containerBanner: {
        height: '10%',
        width: '100%',
        justifyContent: 'flex-start',
        alignItems: 'center'
    },

    containerButtonAccept: {
        width: '100%',
        height: '20%',
        justifyContent: 'center',
        alignItems: 'center'
    },

    buttonAccept: {
        padding: Dimensions.get("window").height / 74,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#00ACC1',
        borderStyle: 'solid',
        borderWidth: 2,
        width: '100%',
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.29,
        shadowRadius: 4.65,
        elevation: 7,
    },

    textButtonAccept: {
        fontSize: Dimensions.get("window").height / 41,
        color: '#ffffff',
        fontFamily: 'Inter-Medium'
    },

    containerComeback: {
        height: '6%',
        padding: 10
    },

    buttonComeback: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start'
    },

    textComeback: {
        marginLeft: 5,
        fontSize: 16,
        color: "#00ACC1"
    },

})