
import { StyleSheet } from "react-native";

export const homeStyles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#FFF9F0",
    },

    header: {
        paddingHorizontal: 18,
        paddingBottom: 19,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
    },

    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 19,
    },

    brandRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 11,
    },

    logo: {
        width: 45,
        height: 45,
        backgroundColor: "#FFFFFF",
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center",
    },

    logoEmoji: {
        fontSize: 26,
    },

    brandName: {
        color: "#FFFFFF",
        fontSize: 21,
        fontWeight: "900",
        letterSpacing: -0.5,
    },

    brandTagline: {
        color: "#C8E5D3",
        fontSize: 9,
        fontWeight: "700",
        letterSpacing: 1.1,
        marginTop: 3,
    },

    headerIcon: {
        width: 43,
        height: 43,
        borderRadius: 15,
        backgroundColor: "rgba(255,255,255,0.13)",
        alignItems: "center",
        justifyContent: "center",
    },

    location: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 13,
        paddingVertical: 12,
        borderRadius: 15,
    },

    locationText: {
        flex: 1,
    },

    locationLabel: {
        fontSize: 9,
        color: "#89958B",
        fontWeight: "800",
        letterSpacing: 0.8,
        marginBottom: 3,
    },

    locationAddress: {
        color: "#193C2C",
        fontSize: 13,
        fontWeight: "800",
    },

    nearestText: {
        color: "#D8ECDD",
        fontSize: 11,
        marginTop: 9,
    },

    listContent: {
        paddingHorizontal: 16,
        paddingTop: 18,
    },

    hero: {
        minHeight: 166,
        borderRadius: 23,
        padding: 17,
        flexDirection: "row",
        alignItems: "center",
        overflow: "hidden",
        marginBottom: 19,
    },

    heroContent: {
        flex: 1,
        zIndex: 1,
    },

    heroBadge: {
        alignSelf: "flex-start",
        backgroundColor: "#F7D79D",
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 7,
        marginBottom: 10,
    },

    heroBadgeText: {
        color: "#925517",
        fontSize: 9,
        fontWeight: "900",
        letterSpacing: 0.6,
    },

    heroTitle: {
        color: "#174A32",
        fontSize: 24,
        fontWeight: "900",
        lineHeight: 29,
    },

    heroDescription: {
        color: "#6E755E",
        fontSize: 11,
        marginTop: 7,
    },

    heroButton: {
        alignSelf: "flex-start",
        backgroundColor: "#247346",
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        paddingHorizontal: 12,
        paddingVertical: 9,
        borderRadius: 10,
        marginTop: 12,
    },

    heroButtonText: {
        color: "#FFFFFF",
        fontSize: 11,
        fontWeight: "800",
    },

    heroFood: {
        width: 130,
        height: 130,
        borderRadius: 35,
        backgroundColor: "#FFE0A7",
        alignItems: "center",
        justifyContent: "center",
        marginLeft: 4,
        transform: [{ rotate: "5deg" }],
    },

    heroFoodEmoji: {
        fontSize: 58,
    },

    heroLeaf: {
        position: "absolute",
        top: -4,
        right: 0,
        fontSize: 23,
    },

    searchBox: {
        height: 51,
        borderRadius: 15,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#EFE8DA",
        paddingHorizontal: 13,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginBottom: 23,
    },

    searchInput: {
        flex: 1,
        fontSize: 12,
        color: "#193C2C",
        paddingVertical: 0,
    },

    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
    },

    sectionTitle: {
        color: "#193C2C",
        fontSize: 22,
        fontWeight: "900",
        letterSpacing: -0.6,
    },

    sectionSubtitle: {
        color: "#89958B",
        fontSize: 11,
        marginTop: 4,
    },

    countBadge: {
        backgroundColor: "#E5F2E7",
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 7,
    },

    countText: {
        color: "#247346",
        fontSize: 10,
        fontWeight: "800",
    },

    dishRow: {
        gap: 11,
    },

    dishCard: {
        flex: 1,
        minWidth: 0,
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        borderWidth: 1,
        borderColor: "#EFE8DA",
        marginBottom: 12,
        overflow: "hidden",
    },

    dishSelected: {
        borderColor: "#247346",
        borderWidth: 2,
        backgroundColor: "#F5FBF5",
    },

    dishImage: {
        width: "100%",
        height: 165,
        overflow: "hidden",
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        position: "relative",
    },

    dishPhoto: {
        width: "100%",
        height: "100%",
    },

    selectedBadge: {
        position: "absolute",
        right: 8,
        top: 8,
        backgroundColor: "#247346",
        width: 23,
        height: 23,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },

    dishDetails: {
        padding: 11,
    },

    dishName: {
        color: "#193C2C",
        fontSize: 13,
        fontWeight: "900",
    },

    dishDescription: {
        color: "#89958B",
        fontSize: 10,
        lineHeight: 15,
        marginTop: 5,
        minHeight: 30,
    },

    dishFooter: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 10,
    },

    dishPrice: {
        color: "#247346",
        fontSize: 17,
        fontWeight: "900",
    },

    addButton: {
        width: 32,
        height: 32,
        borderRadius: 11,
        backgroundColor: "#247346",
        alignItems: "center",
        justifyContent: "center",
    },

    dishTag: {
        alignSelf: "flex-start",
        backgroundColor: "#FFF0D8",
        borderRadius: 6,
        paddingHorizontal: 7,
        paddingVertical: 4,
        marginTop: 9,
    },

    dishTagText: {
        color: "#A75D14",
        fontSize: 9,
        fontWeight: "800",
    },

    empty: {
        paddingVertical: 40,
        alignItems: "center",
    },

    emptyEmoji: {
        fontSize: 38,
    },

    emptyTitle: {
        color: "#193C2C",
        fontSize: 16,
        fontWeight: "800",
        marginTop: 10,
    },

    emptyDescription: {
        color: "#89958B",
        fontSize: 12,
        textAlign: "center",
        marginTop: 6,
    },

    freshness: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        backgroundColor: "#E5F2E7",
        borderRadius: 15,
        padding: 14,
        marginTop: 6,
        marginBottom: 10,
    },

    freshnessTitle: {
        color: "#174A32",
        fontSize: 12,
        fontWeight: "800",
    },

    freshnessSubtitle: {
        color: "#66816D",
        fontSize: 10,
        marginTop: 4,
    },

    bottomBar: {
        flexDirection: "row",
        gap: 10,
        paddingHorizontal: 14,
        paddingTop: 12,
        backgroundColor: "#FFFFFF",
        borderTopWidth: 1,
        borderTopColor: "#EFE8DA",
    },

    orderButton: {
        flex: 1,
        minWidth: 0,
        minHeight: 47,
        borderRadius: 15,
        flexDirection: "row",
        alignItems: "center",
        gap: 9,
        paddingHorizontal: 12,
    },

    singleButton: {
        backgroundColor: "#247346",
    },

    monthlyButton: {
        backgroundColor: "#FFE6BB",
        borderWidth: 1,
        borderColor: "#F4D3A0",
    },

    singleButtonTitle: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "900",
    },

    singleButtonSubtitle: {
        color: "#D9EDE0",
        fontSize: 9,
        marginTop: 4,
    },

    monthlyButtonTitle: {
        color: "#8D5114",
        fontSize: 12,
        fontWeight: "900",
    },

    monthlyButtonSubtitle: {
        color: "#A87840",
        fontSize: 9,
        marginTop: 4,
    },
});
