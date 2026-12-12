
import { StyleSheet } from "react-native";
import { C } from "../../theme/colors";

export const s = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: C.bg || "#FFF9F0",
    },

    content: {
        flex: 1,
        paddingHorizontal: 22,
        paddingTop: 24,
        alignItems: "center",
        justifyContent: "center",
    },

    heroIcon: {
        width: 78,
        height: 78,
        borderRadius: 26,
        backgroundColor: C.mint || "#E5F2E7",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 20,
    },

    heading: {
        color: C.ink || "#183B2A",
        fontSize: 27,
        fontWeight: "900",
        textAlign: "center",
    },

    subtitle: {
        color: C.mute || "#7B877E",
        fontSize: 13,
        lineHeight: 20,
        textAlign: "center",
        marginTop: 8,
        marginBottom: 25,
    },

    amountCard: {
        width: "100%",
        backgroundColor: C.card || "#FFFFFF",
        borderRadius: 23,
        padding: 21,
        borderWidth: 1,
        borderColor: C.line || "#E8EDE6",
        shadowColor: "#173D27",
        shadowOpacity: 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 5 },
        elevation: 2,
    },

    amountLabel: {
        color: C.mute || "#7B877E",
        fontSize: 12,
        fontWeight: "600",
        textAlign: "center",
    },

    amount: {
        color: C.green || "#247346",
        fontSize: 43,
        fontWeight: "900",
        textAlign: "center",
        letterSpacing: -1,
        marginTop: 7,
        marginBottom: 20,
    },

    divider: {
        height: 1,
        backgroundColor: C.line || "#E8EDE6",
        marginBottom: 16,
    },

    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 12,
        marginBottom: 13,
    },

    summaryLabel: {
        color: C.mute || "#7B877E",
        fontSize: 12,
        flex: 1,
    },

    summaryValue: {
        color: C.ink || "#183B2A",
        fontSize: 12,
        fontWeight: "800",
        textAlign: "right",
        flex: 1,
    },

    pendingLabel: {
        color: "#A76C16",
        fontSize: 12,
        fontWeight: "800",
    },

    methodCard: {
        width: "100%",
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 13,
        backgroundColor: C.mint || "#E5F2E7",
        padding: 16,
        borderRadius: 17,
        marginTop: 17,
        marginBottom: 20,
    },

    methodTextWrap: {
        flex: 1,
    },

    methodTitle: {
        color: C.ink || "#183B2A",
        fontSize: 13,
        fontWeight: "900",
    },

    methodSubtitle: {
        color: C.mute || "#68766B",
        fontSize: 11,
        lineHeight: 17,
        marginTop: 5,
    },

    mainButton: {
        width: "100%",
        marginTop: 2,
    },

    disclaimer: {
        color: C.mute || "#7B877E",
        fontSize: 10,
        lineHeight: 16,
        textAlign: "center",
        marginTop: 13,
        paddingHorizontal: 10,
    },

    cancelButton: {
        padding: 15,
        marginTop: 8,
    },

    cancelText: {
        color: C.mute || "#7B877E",
        fontSize: 12,
        fontWeight: "700",
    },

    centerState: {
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
    },

    processingIcon: {
        width: 95,
        height: 95,
        borderRadius: 32,
        backgroundColor: C.mint || "#E5F2E7",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 24,
    },

    stateTitle: {
        color: C.ink || "#183B2A",
        fontSize: 22,
        fontWeight: "900",
        textAlign: "center",
    },

    stateDescription: {
        color: C.mute || "#7B877E",
        fontSize: 13,
        lineHeight: 21,
        textAlign: "center",
        marginTop: 10,
        maxWidth: 300,
    },

    loadingTrack: {
        height: 5,
        width: "65%",
        backgroundColor: "#DDE9DD",
        borderRadius: 5,
        overflow: "hidden",
        marginTop: 25,
    },

    loadingFill: {
        height: "100%",
        width: "65%",
        backgroundColor: C.green || "#247346",
        borderRadius: 5,
    },

    successIcon: {
        width: 105,
        height: 105,
        borderRadius: 36,
        backgroundColor: "#2FBF8A",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 23,
    },

    successTitle: {
        color: C.ink || "#183B2A",
        fontSize: 23,
        fontWeight: "900",
        textAlign: "center",
    },

    receiptCard: {
        width: "100%",
        backgroundColor: C.card || "#FFFFFF",
        borderWidth: 1,
        borderColor: C.line || "#E8EDE6",
        borderRadius: 19,
        alignItems: "center",
        padding: 20,
        marginTop: 24,
    },

    receiptLabel: {
        color: C.mute || "#7B877E",
        fontSize: 11,
    },

    receiptAmount: {
        color: C.green || "#247346",
        fontSize: 29,
        fontWeight: "900",
        marginTop: 6,
    },

    receiptNote: {
        color: C.mute || "#7B877E",
        fontSize: 10,
        marginTop: 8,
    },

    emptyState: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 26,
    },

    emptyTitle: {
        color: C.ink || "#183B2A",
        fontSize: 21,
        fontWeight: "900",
        marginTop: 18,
    },

    emptyDescription: {
        color: C.mute || "#7B877E",
        fontSize: 13,
        lineHeight: 20,
        textAlign: "center",
        marginTop: 8,
        marginBottom: 20,
    },
});
