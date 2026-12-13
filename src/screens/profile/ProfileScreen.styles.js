import { StyleSheet } from "react-native";

const C = {
    green: "#174A32",
    greenDark: "#103A27",
    greenLight: "#E5F2E7",
    cream: "#FFF9F0",
    white: "#FFFFFF",
    ink: "#24352A",
    muted: "#818981",
    border: "#E8EAE3",
    red: "#C74747",
    pale: "#F7F9F4",
};

export const s = StyleSheet.create({
    flex: {
        flex: 1,
    },

    screen: {
        flex: 1,
        backgroundColor: C.cream,
    },

    scrollContent: {
        flexGrow: 1,
    },

    // Header

    hero: {
        backgroundColor: C.green,
        paddingHorizontal: 22,
        paddingBottom: 22,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },

    heroTop: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 25,
    },

    eyebrow: {
        fontSize: 10,
        letterSpacing: 2.5,
        fontWeight: "800",
        color: "#BBD7C1",
        marginBottom: 5,
    },

    heroTitle: {
        fontSize: 29,
        fontWeight: "800",
        color: C.white,
        letterSpacing: -0.7,
    },

    editButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: C.cream,
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 14,
        gap: 6,
    },

    editButtonText: {
        color: C.green,
        fontSize: 13,
        fontWeight: "700",
    },

    identity: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },

    avatar: {
        width: 76,
        height: 76,
        borderRadius: 25,
        backgroundColor: "#F1D9A5",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 3,
        borderColor: "#FFFFFF",
    },

    avatarText: {
        fontSize: 31,
        fontWeight: "800",
        color: C.green,
    },

    avatarBadge: {
        position: "absolute",
        right: -5,
        bottom: -4,
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: "#4D9A62",
        borderWidth: 2,
        borderColor: C.green,
        alignItems: "center",
        justifyContent: "center",
    },

    identityInfo: {
        flex: 1,
    },

    profileName: {
        color: C.white,
        fontSize: 23,
        fontWeight: "800",
        marginBottom: 5,
    },

    profileContact: {
        color: "#D4E5D7",
        fontSize: 13,
        marginBottom: 11,
    },

    memberPill: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 5,
        backgroundColor: "#E1F0D8",
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
    },

    memberPillText: {
        color: C.green,
        fontSize: 10,
        fontWeight: "800",
    },

    heroFooter: {
        marginTop: 24,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: "rgba(255,255,255,0.16)",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 17,
    },

    heroFooterItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
    },

    heroFooterText: {
        color: "#E2EDE4",
        fontSize: 12,
        fontWeight: "600",
    },

    heroFooterDivider: {
        height: 17,
        width: 1,
        backgroundColor: "rgba(255,255,255,0.24)",
    },

    // Main body

    body: {
        paddingHorizontal: 18,
        paddingTop: 25,
    },

    sectionHeading: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 13,
        marginTop: 5,
    },

    sectionTitle: {
        color: C.ink,
        fontSize: 18,
        fontWeight: "800",
        letterSpacing: -0.3,
    },

    sectionSubtitle: {
        color: C.muted,
        fontSize: 12,
        marginTop: 5,
        lineHeight: 17,
    },

    textAction: {
        paddingVertical: 7,
        paddingHorizontal: 3,
    },

    textActionLabel: {
        fontSize: 12,
        color: C.green,
        fontWeight: "800",
    },

    // Cards

    card: {
        backgroundColor: C.white,
        borderRadius: 21,
        paddingHorizontal: 15,
        paddingVertical: 3,
        borderWidth: 1,
        borderColor: C.border,
        marginBottom: 25,
        shadowColor: "#183B27",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.035,
        shadowRadius: 10,
        elevation: 2,
    },

    detailRow: {
        minHeight: 76,
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#F0F1EC",
        gap: 12,
    },

    lastRow: {
        borderBottomWidth: 0,
    },

    rowIcon: {
        width: 43,
        height: 43,
        borderRadius: 15,
        backgroundColor: C.greenLight,
        alignItems: "center",
        justifyContent: "center",
    },

    rowContent: {
        flex: 1,
        justifyContent: "center",
    },

    rowLabel: {
        color: C.muted,
        fontSize: 11,
        fontWeight: "600",
        marginBottom: 5,
    },

    rowValue: {
        color: C.ink,
        fontSize: 14,
        fontWeight: "700",
    },

    placeholderValue: {
        color: "#A1A8A0",
        fontWeight: "500",
    },

    accountRow: {
        minHeight: 79,
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#F0F1EC",
        gap: 12,
    },

    accountTitle: {
        color: C.ink,
        fontSize: 14,
        fontWeight: "800",
        marginBottom: 5,
    },

    rowSubtitle: {
        color: C.muted,
        fontSize: 11,
        lineHeight: 16,
    },

    // Edit form

    editIntro: {
        flexDirection: "row",
        alignItems: "center",
        gap: 11,
        paddingVertical: 17,
        marginBottom: 5,
        borderBottomWidth: 1,
        borderBottomColor: C.border,
    },

    editIntroIcon: {
        width: 45,
        height: 45,
        borderRadius: 15,
        backgroundColor: C.greenLight,
        alignItems: "center",
        justifyContent: "center",
    },

    editIntroText: {
        flex: 1,
    },

    editIntroTitle: {
        color: C.ink,
        fontSize: 15,
        fontWeight: "800",
    },

    editIntroSubtitle: {
        color: C.muted,
        fontSize: 11,
        marginTop: 4,
        lineHeight: 16,
    },

    fieldWrap: {
        marginTop: 16,
    },

    fieldLabel: {
        color: C.ink,
        fontSize: 12,
        fontWeight: "700",
        marginBottom: 8,
    },

    input: {
        minHeight: 49,
        borderWidth: 1,
        borderColor: C.border,
        borderRadius: 13,
        paddingHorizontal: 13,
        paddingVertical: 12,
        color: C.ink,
        backgroundColor: "#FCFCFA",
        fontSize: 14,
    },

    addressInput: {
        minHeight: 85,
        paddingTop: 13,
    },

    genderRow: {
        flexDirection: "row",
        gap: 8,
        marginTop: 3,
        marginBottom: 4,
    },

    genderChip: {
        flex: 1,
        minHeight: 43,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: C.border,
        backgroundColor: C.white,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
        paddingHorizontal: 5,
    },

    genderChipActive: {
        borderColor: C.green,
        backgroundColor: C.greenLight,
    },

    genderText: {
        color: C.muted,
        fontSize: 12,
        fontWeight: "600",
    },

    genderTextActive: {
        color: C.green,
        fontWeight: "800",
    },

    formActions: {
        flexDirection: "row",
        gap: 10,
        marginTop: 23,
        marginBottom: 15,
    },

    cancelButton: {
        flex: 0.8,
        minHeight: 49,
        borderRadius: 14,
        backgroundColor: "#F1F3EE",
        alignItems: "center",
        justifyContent: "center",
    },

    cancelButtonText: {
        color: C.ink,
        fontSize: 13,
        fontWeight: "800",
    },

    saveButton: {
        flex: 1.4,
        minHeight: 49,
        borderRadius: 14,
        backgroundColor: C.green,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingHorizontal: 10,
    },

    saveButtonText: {
        color: C.white,
        fontSize: 13,
        fontWeight: "800",
    },

    disabledButton: {
        opacity: 0.6,
    },

    // Delivery card

    addressCard: {
        backgroundColor: "#EDF5E9",
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#DCE9D6",
        padding: 16,
        marginBottom: 25,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },

    addressIcon: {
        width: 46,
        height: 46,
        borderRadius: 15,
        backgroundColor: C.white,
        alignItems: "center",
        justifyContent: "center",
    },

    addressContent: {
        flex: 1,
    },

    addressTitle: {
        color: C.green,
        fontSize: 14,
        fontWeight: "800",
        marginBottom: 5,
    },

    addressText: {
        color: "#667365",
        fontSize: 12,
        lineHeight: 18,
    },

    addressLink: {
        color: C.green,
        fontSize: 11,
        fontWeight: "800",
        marginTop: 8,
    },

    // Support

    supportCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F4EBD7",
        borderWidth: 1,
        borderColor: "#EDE0C5",
        borderRadius: 19,
        padding: 16,
        gap: 12,
        marginTop: 1,
    },

    supportIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: C.white,
        alignItems: "center",
        justifyContent: "center",
    },

    supportContent: {
        flex: 1,
    },

    supportTitle: {
        color: C.ink,
        fontSize: 14,
        fontWeight: "800",
    },

    supportSubtitle: {
        color: "#797766",
        fontSize: 11,
        marginTop: 5,
        lineHeight: 16,
    },

    // Logout and footer

    logoutButton: {
        minHeight: 55,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#F0DCDC",
        backgroundColor: C.white,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 9,
        marginTop: 19,
    },

    logoutText: {
        color: C.red,
        fontSize: 14,
        fontWeight: "800",
    },

    footer: {
        alignItems: "center",
        paddingTop: 29,
        paddingBottom: 8,
    },

    footerLogo: {
        width: 32,
        height: 32,
        borderRadius: 11,
        backgroundColor: C.greenLight,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 8,
    },

    footerBrand: {
        color: C.green,
        fontSize: 14,
        fontWeight: "900",
        letterSpacing: 0.4,
    },

    footerTagline: {
        color: C.muted,
        fontSize: 11,
        marginTop: 5,
    },

    version: {
        color: "#A0A69E",
        fontSize: 10,
        marginTop: 11,
    },
});