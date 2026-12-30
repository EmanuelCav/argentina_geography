import { Dimensions, StyleSheet } from "react-native";

export const statisticsStyles = StyleSheet.create({

    containerHeaderStatistics: {
        borderWidth: 1,
        borderColor: '#ffffff',
        borderStyle: 'solid',
        padding: Dimensions.get("window").height / 106,
        backgroundColor: '#00ACC1',
        marginTop: 12,
        borderRadius: 14
    },

    statisticsListEmpty: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },

    textStatisticsListEmpty: {
        color: "#00ACC1",
        fontSize: 16,
        textAlign: 'center'
    },

    containerBodyStatistics: {
        flex: 1,
        marginTop: 7
    },

    containerStatistic: {
        padding: Dimensions.get("window").height / 106,
        borderStyle: 'solid',
        borderColor: '#ffffff',
        backgroundColor: '#00ACC1',
        borderWidth: 2,
        marginVertical: Dimensions.get("window").height / 148
    },

    categoryText: {
        fontSize: Dimensions.get("window").height / 57,
        color: '#ffffff',
        fontFamily: 'Inter-Bold',
        marginBottom: Dimensions.get("window").height / 187
    },

    statisticText: {
        fontSize: Dimensions.get("window").height / 62,
        color: '#ffffff'
    }

})