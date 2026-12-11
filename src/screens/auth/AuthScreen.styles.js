import { StyleSheet } from "react-native";

export const authStyles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#FFFDF8",
    },
    scroll: {
        flexGrow: 1,
        justifyContent: "center",
        paddingHorizontal: 22,
        paddingVertical: 28,
    },

    // Branding
    topBar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 30,
    },
    brandRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    logo: {
        width: 46,
        height: 46,
        borderRadius: 15,
        backgroundColor: "#E8F5D5",
        alignItems: "center",
        justifyContent: "center",
    },
    logoText: {
        fontSize: 27,
    },
    brand: {
        fontSize: 21,
        fontWeight: "900",
        color: "#173B25",
        letterSpacing: -0.7,
        marginTop:10,
    },
    brandSub: {
        color: "#818579",
        fontSize: 10,
        marginTop: 2,
    },
    deliveryBadge: {
        backgroundColor: "#FFF0E6",
        paddingHorizontal: 10,
        paddingVertical: 7,
        borderRadius: 10,
    },
    deliveryBadgeText: {
        color: "#E65B25",
        fontSize: 10,
        fontWeight: "900",
    },

    // Hero
    hero: {
        marginBottom: 24,
    },
    eyebrow: {
        color: "#E65B25",
        fontWeight: "900",
        fontSize: 11,
        letterSpacing: 1.5,
        marginBottom: 10,
    },
    heading: {
        color: "#183B27",
        fontSize: 36,
        lineHeight: 42,
        fontWeight: "900",
        letterSpacing: -1.2,
    },
    headingAccent: {
        color: "#E65B25",
    },
    description: {
        color: "#777B70",
        fontSize: 13,
        lineHeight: 20,
        marginTop: 9,
    },

    // Login form
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: "#F0EEE7",
        shadowColor: "#25391F",
        shadowOpacity: 0.07,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 6 },
        elevation: 4,
    },
    tabs: {
        flexDirection: "row",
        backgroundColor: "#F3F3ED",
        padding: 4,
        borderRadius: 13,
        marginBottom: 22,
    },
    tab: {
        flex: 1,
        alignItems: "center",
        paddingVertical: 12,
        borderRadius: 10,
    },
    activeTab: {
        backgroundColor: "#E65B25",
    },
    tabText: {
        color: "#7C8076",
        fontWeight: "800",
        fontSize: 14,
    },
    activeTabText: {
        color: "#FFFFFF",
    },
    formTitle: {
        color: "#193B28",
        fontSize: 23,
        fontWeight: "900",
    },
    formSubtitle: {
        color: "#888B80",
        fontSize: 12,
        lineHeight: 18,
        marginTop: 5,
        marginBottom: 20,
    },
    label: {
        color: "#4C584B",
        fontSize: 11,
        fontWeight: "900",
        marginBottom: 7,
        letterSpacing: 0.5,
    },
    input: {
        height: 49,
        backgroundColor: "#FAFAF6",
        borderWidth: 1,
        borderColor: "#E9E9E0",
        borderRadius: 12,
        paddingHorizontal: 13,
        fontSize: 14,
        color: "#193B28",
        marginBottom: 14,
    },
    passwordRow: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FAFAF6",
        borderWidth: 1,
        borderColor: "#E9E9E0",
        borderRadius: 12,
        paddingHorizontal: 13,
        marginBottom: 8,
    },
    passwordInput: {
        flex: 1,
        height: 49,
        color: "#193B28",
        fontSize: 14,
    },
    showPassword: {
        color: "#E65B25",
        fontSize: 11,
        fontWeight: "900",
        padding: 8,
    },
    forgot: {
        textAlign: "right",
        color: "#E65B25",
        fontSize: 12,
        fontWeight: "800",
        marginTop: 7,
        marginBottom: 17,
    },
    button: {
        height: 53,
        backgroundColor: "#E65B25",
        borderRadius: 13,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 7,
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "900",
    },
    buttonArrow: {
        color: "#FFFFFF",
        fontSize: 19,
        fontWeight: "800",
        marginLeft: 9,
    },
    footer: {
        alignItems: "center",
        marginTop: 20,
    },
    footerText: {
        fontSize: 12,
        color: "#85877D",
    },
    footerLink: {
        color: "#173B25",
        fontWeight: "900",
    },
    bottomNote: {
        color: "#A0A195",
        fontSize: 10,
        textAlign: "center",
        marginTop: 24,
    },
});