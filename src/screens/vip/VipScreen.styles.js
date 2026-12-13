// screens/vip/VipScreen.styles.js

import { StyleSheet } from "react-native";

const C = {
    background: "#F7F6EF",
    white: "#FFFFFF",
    green: "#174832",
    greenDark: "#103624",
    greenSoft: "#EAF2E9",
    gold: "#D7B563",
    goldSoft: "#FBF4E2",
    text: "#26382B",
    muted: "#818A7E",
    border: "#E8E9DF",
    track: "#E7EDE4",
};

export const s = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: C.background,
    },
    content: {
        paddingHorizontal: 20,
        paddingBottom: 35,
    },

    // Header
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 22,
    },
    eyebrow: {
        color: C.green,
        fontSize: 9,
        fontWeight: "900",
        letterSpacing: 1.8,
        marginBottom: 7,
    },
    heading: {
        color: C.text,
        fontSize: 25,
        fontWeight: "900",
        letterSpacing: -0.7,
    },
    subtitle: {
        color: C.muted,
        fontSize: 12,
        marginTop: 6,
    },
    headerIcon: {
        width: 46,
        height: 46,
        borderRadius: 16,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: "#EDE0BD",
        alignItems: "center",
        justifyContent: "center",
        marginLeft: 10,
    },
    headerEmoji: {
        color: C.green,
        fontSize: 24,
        fontWeight: "800",
    },

    // Membership card
    cardWrap: {
        marginBottom: 22,
    },

    // General panel
    panel: {
        backgroundColor: C.white,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: C.border,
        padding: 18,
        marginBottom: 18,
        shadowColor: "#183B27",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.045,
        shadowRadius: 10,
        elevation: 2,
    },
    panelTop: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
    },
    smallIcon: {
        width: 46,
        height: 46,
        borderRadius: 15,
        backgroundColor: C.greenSoft,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    smallIconText: {
        fontSize: 23,
    },
    panelHeadingWrap: {
        flex: 1,
    },
    panelTitle: {
        color: C.text,
        fontSize: 16,
        fontWeight: "800",
        letterSpacing: -0.2,
    },
    panelSubtitle: {
        color: C.muted,
        fontSize: 11,
        lineHeight: 16,
        marginTop: 5,
    },
    sectionEyebrow: {
        color: C.green,
        fontSize: 9,
        fontWeight: "900",
        letterSpacing: 1.5,
        marginBottom: 7,
    },

    // Pricing
    priceRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#F8F8F2",
        borderRadius: 16,
        padding: 15,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#EFF0E8",
    },
    priceLabel: {
        color: C.muted,
        fontSize: 10,
        fontWeight: "600",
    },
    priceLine: {
        flexDirection: "row",
        alignItems: "baseline",
        marginTop: 4,
    },
    price: {
        color: C.green,
        fontSize: 28,
        fontWeight: "900",
        letterSpacing: -0.7,
    },
    perMonth: {
        color: C.muted,
        fontSize: 11,
        marginLeft: 3,
    },
    mealBadge: {
        backgroundColor: C.goldSoft,
        borderRadius: 10,
        paddingHorizontal: 11,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: "#EDE0BD",
    },
    mealBadgeText: {
        color: "#866725",
        fontSize: 9,
        fontWeight: "900",
        letterSpacing: 0.5,
    },
    description: {
        color: C.muted,
        fontSize: 12,
        lineHeight: 19,
        marginBottom: 15,
    },

    // Features
    featureList: {
        marginBottom: 19,
        gap: 12,
    },
    featureRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    checkCircle: {
        width: 21,
        height: 21,
        borderRadius: 11,
        backgroundColor: C.greenSoft,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 10,
    },
    checkMark: {
        color: C.green,
        fontSize: 12,
        fontWeight: "900",
    },
    featureText: {
        color: C.text,
        fontSize: 12,
        fontWeight: "600",
        flex: 1,
    },

    // Buttons and links
    primaryButton: {
        borderRadius: 14,
        minHeight: 49,
    },
    secondaryButton: {
        marginTop: 18,
        borderRadius: 13,
        minHeight: 46,
    },
    renewButton: {
        marginTop: 14,
        borderRadius: 13,
        minHeight: 47,
    },
    helperText: {
        color: C.muted,
        fontSize: 10,
        lineHeight: 15,
        textAlign: "center",
        marginTop: 12,
    },
    forgotButton: {
        alignSelf: "center",
        paddingVertical: 13,
        paddingHorizontal: 10,
    },
    link: {
        color: C.green,
        fontSize: 12,
        fontWeight: "800",
    },

    // Membership status
    statusHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 18,
        gap: 10,
    },
    activeBadge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: C.greenSoft,
        paddingHorizontal: 10,
        paddingVertical: 7,
        borderRadius: 20,
    },
    activeDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: "#2F8C55",
        marginRight: 6,
    },
    activeText: {
        color: C.green,
        fontSize: 10,
        fontWeight: "800",
    },

    // Tiffin progress
    progressCard: {
        backgroundColor: "#F7F8F2",
        borderRadius: 17,
        padding: 15,
        borderWidth: 1,
        borderColor: "#ECEFE6",
    },
    progressHeading: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 13,
    },
    progressTitle: {
        color: C.text,
        fontSize: 12,
        fontWeight: "700",
    },
    progressCount: {
        color: C.green,
        fontSize: 15,
        fontWeight: "900",
    },
    progressTrack: {
        height: 8,
        borderRadius: 8,
        overflow: "hidden",
        backgroundColor: C.track,
    },
    progressFill: {
        height: "100%",
        borderRadius: 8,
        backgroundColor: C.green,
    },
    progressHint: {
        color: C.muted,
        fontSize: 10,
        marginTop: 10,
    },
    progressMessage: {
        color: C.muted,
        fontSize: 10,
        lineHeight: 15,
        marginTop: 10,
    },

    // Member details
    detailsHeading: {
        color: C.text,
        fontSize: 12,
        fontWeight: "800",
        marginTop: 20,
        marginBottom: 4,
    },
    details: {
        marginTop: 10,
    },

    // Lock membership
    lockButton: {
        alignSelf: "center",
        paddingVertical: 12,
        paddingHorizontal: 14,
        marginBottom: 20,
    },
    lockButtonText: {
        color: C.green,
        fontSize: 12,
        fontWeight: "800",
    },

    // Helpful information
    infoPanel: {
        backgroundColor: C.white,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: C.border,
        paddingHorizontal: 18,
        paddingTop: 19,
        paddingBottom: 8,
        marginBottom: 18,
    },
    infoTitle: {
        color: C.text,
        fontSize: 15,
        fontWeight: "900",
        marginBottom: 7,
    },
    infoSubtitle: {
        color: C.muted,
        fontSize: 11,
        lineHeight: 16,
        marginTop: -1,
        marginBottom: 15,
    },
    stepRow: {
        flexDirection: "row",
        alignItems: "stretch",
    },
    stepNumber: {
        width: 34,
        height: 34,
        borderRadius: 12,
        backgroundColor: C.greenSoft,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
        marginTop: 2,
    },
    stepNumberText: {
        color: C.green,
        fontSize: 10,
        fontWeight: "900",
    },
    stepContent: {
        flex: 1,
        paddingBottom: 19,
        paddingTop: 2,
    },
    stepBorder: {
        borderLeftWidth: 1,
        borderLeftColor: "#E6E9DF",
        marginLeft: -29,
        paddingLeft: 29,
        marginTop: 32,
    },
    stepTitle: {
        color: C.text,
        fontSize: 12,
        fontWeight: "800",
    },
    stepDetail: {
        color: C.muted,
        fontSize: 11,
        lineHeight: 16,
        marginTop: 4,
    },

    // Footer
    footer: {
        color: C.muted,
        fontSize: 10,
        lineHeight: 16,
        textAlign: "center",
        paddingHorizontal: 12,
        marginTop: 1,
        marginBottom: 8,
    },
});