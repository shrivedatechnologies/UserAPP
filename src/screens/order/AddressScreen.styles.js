
import { StyleSheet } from "react-native";
import { C } from "../../theme/colors";

export const s = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: C.bg || "#FFF9F0",
    },

    content: {
        paddingHorizontal: 17,
        paddingTop: 12,
        paddingBottom: 35,
    },

    intro: {
        marginBottom: 20,
    },

    eyebrow: {
        color: C.green || "#247346",
        fontSize: 10,
        fontWeight: "900",
        letterSpacing: 1.8,
        marginBottom: 8,
    },

    heading: {
        color: C.ink || "#183B2A",
        fontSize: 25,
        fontWeight: "900",
        letterSpacing: -0.7,
    },

    subtitle: {
        color: C.mute || "#7B877E",
        fontSize: 12,
        lineHeight: 19,
        marginTop: 7,
    },

    steps: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 23,
        paddingHorizontal: 5,
    },

    step: {
        alignItems: "center",
        minWidth: 52,
    },

    stepCircle: {
        width: 29,
        height: 29,
        borderRadius: 15,
        backgroundColor: "#E9EDE7",
        alignItems: "center",
        justifyContent: "center",
    },

    stepCircleActive: {
        backgroundColor: C.green || "#247346",
    },

    stepNumber: {
        color: "#78847A",
        fontSize: 11,
        fontWeight: "900",
    },

    stepNumberActive: {
        color: "#FFFFFF",
    },

    stepLabel: {
        color: C.mute || "#7B877E",
        fontSize: 10,
        fontWeight: "600",
        marginTop: 6,
    },

    stepLabelActive: {
        color: C.green || "#247346",
        fontWeight: "900",
    },

    stepLine: {
        flex: 1,
        height: 1,
        backgroundColor: "#DCE4DA",
        marginHorizontal: 8,
        marginBottom: 17,
    },

    card: {
        backgroundColor: C.card || "#FFFFFF",
        borderRadius: 22,
        padding: 17,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: C.line || "#E8EDE6",
        shadowColor: "#173D27",
        shadowOpacity: 0.05,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        elevation: 2,
    },

    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 16,
    },

    addressIcon: {
        width: 44,
        height: 44,
        borderRadius: 15,
        backgroundColor: C.mint || "#E5F2E7",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 11,
    },

    addressEmoji: {
        color: C.green || "#247346",
        fontSize: 28,
        fontWeight: "800",
    },

    cardHeaderText: {
        flex: 1,
    },

    cardTitle: {
        color: C.ink || "#183B2A",
        fontSize: 16,
        fontWeight: "900",
    },

    cardSubtitle: {
        color: C.mute || "#7B877E",
        fontSize: 11,
        marginTop: 4,
        lineHeight: 16,
    },

    editButton: {
        paddingVertical: 8,
        paddingHorizontal: 13,
        borderRadius: 10,
        backgroundColor: C.mint || "#E5F2E7",
    },

    editText: {
        color: C.green || "#247346",
        fontSize: 12,
        fontWeight: "900",
    },

    addressText: {
        color: C.ink || "#183B2A",
        fontSize: 14,
        lineHeight: 23,
        fontWeight: "600",
    },

    zoneBadge: {
        alignSelf: "flex-start",
        backgroundColor: C.mint || "#E5F2E7",
        borderRadius: 9,
        paddingVertical: 7,
        paddingHorizontal: 11,
        marginTop: 12,
    },

    zoneBadgeText: {
        color: C.green || "#247346",
        fontSize: 11,
        fontWeight: "800",
    },

    addressHint: {
        color: C.mute || "#7B877E",
        fontSize: 10,
        lineHeight: 16,
        marginTop: 12,
    },

    inputLabel: {
        color: C.ink || "#183B2A",
        fontSize: 12,
        fontWeight: "800",
        marginTop: 8,
        marginBottom: 8,
    },

    editActions: {
        flexDirection: "row",
        gap: 10,
        marginTop: 12,
    },

    actionButton: {
        flex: 1,
    },

    itemRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 19,
        marginBottom: 15,
    },

    foodIcon: {
        width: 49,
        height: 49,
        borderRadius: 15,
        backgroundColor: "#FFF2D9",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },

    foodEmoji: {
        fontSize: 26,
    },

    itemInfo: {
        flex: 1,
    },

    itemName: {
        color: C.ink || "#183B2A",
        fontSize: 13,
        fontWeight: "800",
    },

    itemCaption: {
        color: C.mute || "#7B877E",
        fontSize: 10,
        marginTop: 5,
    },

    itemPrice: {
        color: C.ink || "#183B2A",
        fontSize: 14,
        fontWeight: "900",
        marginLeft: 8,
    },

    divider: {
        height: 1,
        backgroundColor: C.line || "#E8EDE6",
        marginVertical: 13,
    },

    deliveryNote: {
        flexDirection: "row",
        alignItems: "center",
        padding: 11,
        backgroundColor: C.bg || "#FFF9F0",
        borderRadius: 12,
        marginTop: 12,
    },

    deliveryNoteIcon: {
        color: C.green || "#247346",
        fontSize: 14,
        fontWeight: "900",
        marginRight: 8,
    },

    deliveryNoteText: {
        flex: 1,
        color: C.mute || "#7B877E",
        fontSize: 10,
        lineHeight: 16,
    },

    totalRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    totalLabel: {
        color: C.ink || "#183B2A",
        fontSize: 14,
        fontWeight: "900",
    },

    totalCaption: {
        color: C.mute || "#7B877E",
        fontSize: 10,
        marginTop: 4,
    },

    totalPrice: {
        color: C.green || "#247346",
        fontSize: 25,
        fontWeight: "900",
        letterSpacing: -0.5,
    },

    checkout: {
        marginTop: 1,
    },

    secureRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 13,
    },

    secureIcon: {
        fontSize: 12,
        marginRight: 7,
    },

    secureText: {
        flex: 1,
        color: C.mute || "#7B877E",
        fontSize: 10,
        lineHeight: 16,
        textAlign: "center",
    },

    backButton: {
        alignItems: "center",
        paddingVertical: 15,
    },

    backText: {
        color: C.green || "#247346",
        fontSize: 12,
        fontWeight: "800",
    },
});
