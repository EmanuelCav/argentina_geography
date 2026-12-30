import { Dimensions, StyleSheet } from "react-native";

export const standingsStyles = StyleSheet.create({

    containerRanking: {
        flex: 1
    },

    containerRankingNoUsers: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },

    textRankingNoUsers: {
        color: "#00ACC1",
        fontSize: 14
    },

    containerDateRankingTabs: {
        flexDirection: "row",
        width: "100%",
        borderRadius: 10,
        marginVertical: 7,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#ddd"
    },

    containerHeaderStandings: {
        height: '10%',
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        paddingVertical: 10
    },

    containRankingUser: {
        height: 56,
        backgroundColor: "#00ACC1",
        borderColor: "#ffffff",
        borderWidth: 1,
        borderStyle: "solid",
        paddingHorizontal: 7,
        justifyContent: "space-between",
        flexDirection: 'row',
        alignItems: 'center'
    },

    containPosition: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 6
    },

    positionWidth: {
        width: 32,
        justifyContent: 'center',
        alignItems: 'center'
    },

    position: {
        color: "#ffffff",
        fontSize: 14,
        fontFamily: "Inter-SemiBold",
    },

    rankingUsername: {
        color: "#ffffff",
        fontSize: 14,
    },

    avatar: {
        width: 35,
        height: 35,
        borderRadius: 20,
        marginRight: 4
    },

    tabButton: {
        width: "33.33%",
        justifyContent: "center",
        paddingVertical: 9,
        alignItems: "center",
        backgroundColor: "#ffffff"
    },

    tabButtonActive: {
        backgroundColor: "#00ACC1"
    },

    tabText: {
        fontSize: 12,
        color: "#00ACC1",
        fontFamily: "Inter-Semibold"
    },

    tabTextActive: {
        color: "#ffffff",
        fontFamily: "Inter-SemiBold"
    },

    headerText: {
        fontSize: 14,
        color: "#00ACC1"
    },

    filterButton: {
        padding: 6
    },

    containSelectLanguage: {
        width: '80%',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        borderColor: '#00ACC1',
        backgroundColor: '#ffffff',
        borderStyle: 'solid',
        borderWidth: 3,
        padding: Dimensions.get("window").height / 106
    },

    containRankingUserCurrent: {
        backgroundColor: "#2A555A",
        borderColor: "#00ACC1",
        borderWidth: 1.5
    },

    flag: {
        width: 24,
        height: 16,
        borderRadius: 3,
        marginRight: 3,
        borderColor: "#dcdcdc",
        borderWidth: 1
    },

    paginationBar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        paddingVertical: 8
    },

    arrowBtn: {
        padding: 8,
        borderRadius: 8,
        backgroundColor: "#00ACC1"
    },

    arrowDisabled: {
        backgroundColor: "#2A555A",
        opacity: 0.5
    },

    pageText: {
        color: "#00ACC1",
        fontSize: 14,
        fontFamily: "Inter-Medium"
    }

})