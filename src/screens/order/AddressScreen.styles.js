
import { StyleSheet } from "react-native";

const C = {
    bg: "#F6F7F0",
    white: "#FFFFFF",
    green: "#1E6740",
    dark: "#173D2A",
    soft: "#E9F2E7",
    text: "#25372A",
    muted: "#7D8879",
    border: "#E6E9E0",
    gold: "#E9C875",
};

export const s = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: C.bg,
    },
    content: {
        paddingHorizontal: 18,
        paddingTop: 12,
        paddingBottom: 32,
    },

    intro: {
        backgroundColor: C.dark,
        borderRadius: 23,
        padding: 19,
        marginBottom: 19,
        overflow: "hidden",
    },
    introTop: {
        flexDirection: "row",
        alignItems: "center",
    },
    introText: {
        flex: 1,
        paddingRight: 10,
    },
    eyebrow: {
        color: C.gold,
        fontSize: 9,
        fontWeight: "900",
        letterSpacing: 1.7,
        marginBottom: 8,
    },
    heading: {
        color: C.white,
        fontSize: 24,
        lineHeight: 29,
        fontWeight: "900",
        letterSpacing: -0.5,
    },
    subtitle: {
        color: "#D3DED2",
        fontSize: 11,
        lineHeight: 17,
        marginTop: 7,
    },
    introIcon: {
        width: 53,
        height: 53,
        borderRadius: 17,
        backgroundColor: "rgba(233,200,117,0.13)",
        borderWidth: 1,
        borderColor: "rgba(233,200,117,0.35)",
        alignItems: "center",
        justifyContent: "center",
    },
    progressTrack: {
        flexDirection: "row",
        gap: 5,
        marginTop: 22,
    },
    progressComplete: {
        flex: 1,
        height: 4,
        borderRadius: 4,
        backgroundColor: C.gold,
    },
    progressCurrent: {
        flex: 1,
        height: 4,
        borderRadius: 4,
        backgroundColor: "#719B73",
    },
    progressRemaining: {
        flex: 1,
        height: 4,
        borderRadius: 4,
        backgroundColor: "rgba(255,255,255,0.2)",
    },
    progressLabels: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 8,
    },
    progressActiveText: {
        color: C.gold,
        fontSize: 9,
        fontWeight: "800",
    },
    progressLabel: {
        color: "#C1CEC0",
        fontSize: 9,
        fontWeight: "600",
    },

    card: {
        backgroundColor: C.white,
        borderRadius: 21,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: C.border,
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 16,
    },
    sectionIcon: {
        width: 42,
        height: 42,
        borderRadius: 14,
        backgroundColor: C.soft,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 11,
    },
    sectionHeading: {
        flex: 1,
    },
    sectionTitle: {
        color: C.text,
        fontSize: 15,
        fontWeight: "900",
        letterSpacing: -0.2,
    },
    sectionSubtitle: {
        color: C.muted,
        fontSize: 10,
        marginTop: 4,
    },
    editButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        backgroundColor: C.soft,
        borderRadius: 9,
        paddingHorizontal: 11,
        paddingVertical: 8,
    },
    editText: {
        color: C.green,
        fontSize: 11,
        fontWeight: "900",
    },

    savedAddress: {
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor: "#F8FAF5",
        borderRadius: 15,
        borderWidth: 1,
        borderColor: "#E9EEE5",
        padding: 13,
    },
    homeIcon: {
        width: 37,
        height: 37,
        borderRadius: 12,
        backgroundColor: C.soft,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 11,
    },
    savedAddressInfo: {
        flex: 1,
        paddingRight: 7,
    },
    addressType: {
        color: C.green,
        fontSize: 8,
        fontWeight: "900",
        letterSpacing: 1.1,
        marginBottom: 6,
    },
    addressText: {
        color: C.text,
        fontSize: 12,
        lineHeight: 19,
        fontWeight: "700",
    },
    zoneLine: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        marginTop: 9,
    },
    zoneText: {
        color: C.muted,
        fontSize: 10,
        fontWeight: "600",
    },
    addressNotice: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 7,
        marginTop: 13,
        paddingHorizontal: 2,
    },
    noticeText: {
        flex: 1,
        color: "#8D6B2A",
        fontSize: 10,
        lineHeight: 15,
    },

    editForm: {
        gap: 5,
    },
    inputLabel: {
        color: C.text,
        fontSize: 11,
        fontWeight: "800",
        marginTop: 8,
        marginBottom: 6,
    },
    editActions: {
        flexDirection: "row",
        gap: 10,
        marginTop: 13,
    },
    actionButton: {
        flex: 1,
    },

    itemCountBadge: {
        width: 29,
        height: 29,
        borderRadius: 10,
        backgroundColor: C.soft,
        alignItems: "center",
        justifyContent: "center",
    },
    itemCountText: {
        color: C.green,
        fontSize: 12,
        fontWeight: "900",
    },
    itemRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#F0F1EB",
    },
    lastItemRow: {
        borderBottomWidth: 0,
    },
    foodIcon: {
        width: 46,
        height: 46,
        borderRadius: 14,
        backgroundColor: "#F4F3E9",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 11,
    },
    foodEmoji: {
        fontSize: 23,
    },
    itemInfo: {
        flex: 1,
        paddingRight: 8,
    },
    itemName: {
        color: C.text,
        fontSize: 12,
        fontWeight: "800",
    },
    itemCaption: {
        color: C.muted,
        fontSize: 10,
        marginTop: 5,
    },
    itemPrice: {
        color: C.dark,
        fontSize: 13,
        fontWeight: "900",
    },
    emptyOrder: {
        alignItems: "center",
        paddingVertical: 22,
        gap: 9,
    },
    emptyOrderText: {
        color: C.muted,
        fontSize: 11,
        textAlign: "center",
        lineHeight: 17,
    },

    billDivider: {
        height: 1,
        backgroundColor: C.border,
        marginVertical: 15,
    },
    billRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
    },
    deliveryLabel: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
    },
    billLabel: {
        color: C.muted,
        fontSize: 11,
    },
    billValue: {
        color: C.text,
        fontSize: 12,
        fontWeight: "800",
    },
    feeNote: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginTop: -2,
        marginBottom: 3,
    },
    feeNoteText: {
        flex: 1,
        color: "#64816A",
        fontSize: 9,
        lineHeight: 14,
    },
    totalBox: {
        backgroundColor: "#F0F5EC",
        borderRadius: 15,
        padding: 14,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    totalLabel: {
        color: C.text,
        fontSize: 13,
        fontWeight: "900",
    },
    totalCaption: {
        color: C.muted,
        fontSize: 9,
        marginTop: 4,
    },
    totalPrice: {
        color: C.green,
        fontSize: 23,
        fontWeight: "900",
    },

    bottomSection: {
        paddingTop: 1,
    },
    secureRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 15,
        paddingHorizontal: 3,
    },
    secureIcon: {
        width: 39,
        height: 39,
        borderRadius: 13,
        backgroundColor: C.soft,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 10,
    },
    secureTextWrap: {
        flex: 1,
    },
    secureTitle: {
        color: C.text,
        fontSize: 11,
        fontWeight: "900",
    },
    secureText: {
        color: C.muted,
        fontSize: 10,
        lineHeight: 15,
        marginTop: 3,
    },
    backButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
        paddingVertical: 16,
    },
    backText: {
        color: "#54705A",
        fontSize: 11,
        fontWeight: "800",
    },
});
