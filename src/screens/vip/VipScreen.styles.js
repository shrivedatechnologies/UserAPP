
import { StyleSheet } from "react-native";
import { C } from "../../theme/colors";

export const s = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: C.bg || "#FFF9F0",
    },

    content: {
        paddingHorizontal: 18,
        paddingTop: 14,
        paddingBottom: 36,
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 22,
    },

    eyebrow: {
        color: C.green || "#247346",
        fontSize: 10,
        fontWeight: "900",
        letterSpacing: 2,
        marginBottom: 7,
    },

    heading: {
        color: C.ink || "#183B2A",
        fontSize: 27,
        fontWeight: "900",
        letterSpacing: -0.8,
    },

    subtitle: {
        color: C.mute || "#7B877E",
        fontSize: 13,
        marginTop: 5,
    },

    headerIcon: {
        height: 49,
        width: 49,
        borderRadius: 17,
        backgroundColor: C.mint || "#E5F2E7",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#D3E7D5",
    },

    headerEmoji: {
        color: C.green || "#247346",
        fontSize: 29,
        fontWeight: "900",
    },

    cardWrap: {
        marginBottom: 18,
    },

    panel: {
        backgroundColor: C.card || "#FFFFFF",
        borderRadius: 23,
        padding: 18,
        marginBottom: 17,
        borderWidth: 1,
        borderColor: C.line || "#E8EDE6",
        shadowColor: "#173D27",
        shadowOpacity: 0.055,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 5 },
        elevation: 2,
    },

    panelTop: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
    },

    smallIcon: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: C.mint || "#E5F2E7",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },

    smallIconText: {
        fontSize: 25,
    },

    panelHeadingWrap: {
        flex: 1,
    },

    panelTitle: {
        color: C.ink || "#183B2A",
        fontSize: 18,
        fontWeight: "900",
        letterSpacing: -0.3,
    },

    panelSubtitle: {
        color: C.mute || "#7B877E",
        fontSize: 12,
        marginTop: 5,
    },

    priceRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 17,
        paddingHorizontal: 15,
        backgroundColor: C.bg || "#FFF9F0",
        borderRadius: 17,
        borderWidth: 1,
        borderColor: "#F0E8D9",
    },

    priceLabel: {
        color: C.mute || "#7B877E",
        fontSize: 11,
        fontWeight: "700",
        marginBottom: 5,
    },

    priceLine: {
        flexDirection: "row",
        alignItems: "baseline",
    },

    price: {
        color: C.green || "#247346",
        fontSize: 30,
        fontWeight: "900",
        letterSpacing: -1,
    },

    perMonth: {
        color: C.mute || "#7B877E",
        fontSize: 12,
    },

    mealBadge: {
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderRadius: 10,
        backgroundColor: "#E3F0E4",
    },

    mealBadgeText: {
        color: C.green || "#247346",
        fontSize: 10,
        fontWeight: "900",
        letterSpacing: 0.7,
    },

    description: {
        color: C.mute || "#727E74",
        fontSize: 13,
        lineHeight: 21,
        marginTop: 14,
        marginBottom: 15,
    },

    featureList: {
        marginBottom: 19,
    },

    featureRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
    },

    checkCircle: {
        width: 21,
        height: 21,
        borderRadius: 11,
        backgroundColor: "#E2F1E3",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 10,
    },

    checkMark: {
        color: C.green || "#247346",
        fontSize: 12,
        fontWeight: "900",
    },

    featureText: {
        flex: 1,
        color: C.ink || "#183B2A",
        fontSize: 12,
        fontWeight: "600",
    },

    primaryButton: {
        marginTop: 3,
    },

    helperText: {
        color: C.mute || "#7B877E",
        fontSize: 10,
        lineHeight: 16,
        textAlign: "center",
        marginTop: 11,
    },

    sectionEyebrow: {
        color: C.green || "#247346",
        fontSize: 10,
        fontWeight: "900",
        letterSpacing: 1.5,
        marginBottom: 7,
    },

    forgotButton: {
        alignSelf: "center",
        paddingVertical: 13,
        paddingHorizontal: 10,
    },

    link: {
        color: C.green || "#247346",
        fontSize: 12,
        fontWeight: "800",
    },

    statusHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 17,
    },

    activeBadge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#E4F3E5",
        borderRadius: 20,
        paddingVertical: 7,
        paddingHorizontal: 10,
    },

    activeDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: "#26834C",
        marginRight: 6,
    },

    activeText: {
        color: "#247346",
        fontSize: 10,
        fontWeight: "800",
    },

    progressCard: {
        backgroundColor: C.bg || "#FFF9F0",
        borderRadius: 17,
        padding: 15,
        marginBottom: 17,
        borderWidth: 1,
        borderColor: "#F0E8D9",
    },

    progressHeading: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 12,
    },

    progressTitle: {
        color: C.ink || "#183B2A",
        fontSize: 12,
        fontWeight: "800",
    },

    progressCount: {
        color: C.green || "#247346",
        fontSize: 15,
        fontWeight: "900",
    },

    progressTrack: {
        height: 8,
        borderRadius: 5,
        overflow: "hidden",
        backgroundColor: "#E4E8DF",
    },

    progressFill: {
        height: "100%",
        borderRadius: 5,
        backgroundColor: C.green || "#247346",
    },

    progressHint: {
        color: C.mute || "#7B877E",
        fontSize: 11,
        marginTop: 9,
    },

    details: {
        marginBottom: 10,
    },

    secondaryButton: {
        marginTop: 8,
    },

    renewButton: {
        marginTop: 13,
    },

    lockButton: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 13,
        marginBottom: 18,
    },

    lockButtonText: {
        color: C.green || "#247346",
        fontSize: 12,
        fontWeight: "800",
    },

    infoPanel: {
        padding: 18,
        borderRadius: 22,
        backgroundColor: C.mint || "#E5F2E7",
        marginBottom: 20,
    },

    infoTitle: {
        color: C.ink || "#183B2A",
        fontSize: 16,
        fontWeight: "900",
        marginBottom: 13,
    },

    stepRow: {
        flexDirection: "row",
        alignItems: "stretch",
    },

    stepNumber: {
        width: 34,
        height: 34,
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
        marginTop: 2,
    },

    stepNumberText: {
        color: C.green || "#247346",
        fontSize: 10,
        fontWeight: "900",
    },

    stepContent: {
        flex: 1,
        paddingBottom: 17,
        marginBottom: 14,
    },

    stepBorder: {
        borderBottomWidth: 1,
        borderBottomColor: "#D2E4D4",
    },

    stepTitle: {
        color: C.ink || "#183B2A",
        fontSize: 12,
        fontWeight: "800",
        marginBottom: 4,
    },

    stepDetail: {
        color: C.mute || "#66766B",
        fontSize: 11,
        lineHeight: 17,
    },

    footer: {
        color: C.mute || "#7B877E",
        fontSize: 11,
        lineHeight: 18,
        textAlign: "center",
        paddingHorizontal: 18,
    },
});
