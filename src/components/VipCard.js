
import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const C = {
  green: "#073D2B",
  greenLight: "#10563D",
  gold: "#E9BE62",
  cream: "#FFF8E8",
  muted: "#D4DDCF",
};

export function VipCard({ vip, locked = true, onUnlock }) {
  const name = vip?.name || vip?.fullName || "VIP Member";
  const memberId = vip?.membershipId || vip?.cardNumber || "MEMBER CARD";

  return (
    <Pressable
      onPress={onUnlock}
      accessibilityRole="button"
      accessibilityLabel={locked ? "Unlock VIP membership card" : "Lock VIP membership card"}
      style={({ pressed }) => [
        styles.card,
        pressed && { opacity: 0.94, transform: [{ scale: 0.99 }] },
      ]}
    >
      <View style={styles.backgroundCircle} />
      <View style={styles.goldCorner} />

      {/* Brand and VIP label */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.brandIcon}>
            <Ionicons name="fast-food-outline" size={25} color={C.gold} />
          </View>

          <View>
            <Text style={styles.brand}>Dabba Daily</Text>
            <Text style={styles.tagline}>GOOD FOOD. EVERY DAY.</Text>
          </View>
        </View>

        <View style={styles.vipLabel}>
          <Ionicons name="ribbon" size={16} color={C.gold} />
          <Text style={styles.vipLabelText}>VIP</Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Main card content */}
      <View style={styles.main}>
        <View style={styles.mainText}>
          <Text style={styles.overline}>EXCLUSIVE MEMBERSHIP</Text>
          <Text style={styles.title}>Your Daily{"\n"}VIP Plan</Text>
          <Text style={styles.description}>
            Your meals, made special.
          </Text>
        </View>

        <View style={styles.seal}>
          <Ionicons name="star" size={15} color={C.green} />
          <Text style={styles.sealVip}>VIP</Text>
          <View style={styles.sealLine} />
          <Text style={styles.sealText}>MEMBER</Text>
        </View>
      </View>

      {/* Membership information */}
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Ionicons name="restaurant-outline" size={17} color={C.gold} />
          <View style={styles.metaTextWrap}>
            <Text style={styles.metaValue}>30 Tiffins</Text>
            <Text style={styles.metaLabel}>MONTHLY PLAN</Text>
          </View>
        </View>

        <View style={styles.metaItem}>
          <Ionicons
            name={locked ? "lock-closed-outline" : "checkmark-circle-outline"}
            size={17}
            color={C.gold}
          />
          <View style={styles.metaTextWrap}>
            <Text style={styles.metaValue}>
              {locked ? "Protected" : "Unlocked"}
            </Text>
            <Text style={styles.metaLabel}>CARD STATUS</Text>
          </View>
        </View>
      </View>

      {/* Member details */}
      {!locked && (
        <View style={styles.memberRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.metaLabel}>CARDHOLDER</Text>
            <Text style={styles.memberName} numberOfLines={1}>
              {name}
            </Text>
          </View>
          <View style={{ alignItems: "flex-end", maxWidth: "45%" }}>
            <Text style={styles.metaLabel}>MEMBER ID</Text>
            <Text style={styles.memberId} numberOfLines={1}>
              {memberId}
            </Text>
          </View>
        </View>
      )}

      {/* Lock / unlock strip */}
      <View style={[styles.lockStrip, !locked && styles.unlockedStrip]}>
        <View style={styles.lockIcon}>
          <Ionicons
            name={locked ? "lock-closed" : "checkmark-circle"}
            size={17}
            color={C.green}
          />
        </View>

        <View style={styles.lockTextWrap}>
          <Text style={styles.lockTitle}>
            {locked ? "Your card is locked" : "Membership unlocked"}
          </Text>
          <Text style={styles.lockSubtitle}>
            {locked
              ? "Tap to enter your card password"
              : "Tap to secure your membership"}
          </Text>
        </View>

        <Ionicons
          name={locked ? "arrow-forward-circle" : "shield-checkmark"}
          size={25}
          color={C.green}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.green,
    borderRadius: 24,
    overflow: "hidden",
    padding: 19,
    borderWidth: 1,
    borderColor: "#C7A254",
    elevation: 7,
    shadowColor: "#09291D",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  backgroundCircle: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: C.greenLight,
    top: 30,
    right: -100,
    opacity: 0.65,
  },
  goldCorner: {
    position: "absolute",
    right: -34,
    top: -57,
    width: 95,
    height: 150,
    backgroundColor: C.gold,
    opacity: 0.9,
    transform: [{ rotate: "38deg" }],
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  brandIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "rgba(233,190,98,0.65)",
    backgroundColor: "rgba(0,0,0,0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  brand: {
    color: C.cream,
    fontSize: 17,
    fontWeight: "900",
  },
  tagline: {
    color: C.gold,
    fontSize: 8,
    letterSpacing: 1,
    fontWeight: "700",
    marginTop: 4,
  },
  vipLabel: {
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  vipLabelText: {
    color: C.gold,
    fontSize: 17,
    fontWeight: "900",
    letterSpacing: 2,
    marginTop: 1,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(233,190,98,0.35)",
    marginTop: 17,
  },
  main: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 21,
  },
  mainText: {
    flex: 1,
    paddingRight: 8,
  },
  overline: {
    color: C.gold,
    fontSize: 8,
    letterSpacing: 1.5,
    fontWeight: "800",
  },
  title: {
    color: C.cream,
    fontSize: 27,
    lineHeight: 31,
    fontWeight: "900",
    marginTop: 7,
  },
  description: {
    color: C.muted,
    fontSize: 11,
    marginTop: 7,
  },
  seal: {
    width: 91,
    height: 91,
    borderRadius: 46,
    borderWidth: 2,
    borderColor: C.gold,
    backgroundColor: "rgba(233,190,98,0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 5,
  },
  sealVip: {
    color: C.gold,
    fontSize: 23,
    fontWeight: "900",
    marginTop: 1,
  },
  sealLine: {
    height: 1,
    width: 42,
    backgroundColor: C.gold,
    marginVertical: 3,
  },
  sealText: {
    color: C.cream,
    fontSize: 7,
    letterSpacing: 1.5,
    fontWeight: "800",
  },
  metaRow: {
    flexDirection: "row",
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "rgba(233,190,98,0.3)",
    gap: 10,
  },
  metaItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  metaTextWrap: {
    flex: 1,
  },
  metaValue: {
    color: C.cream,
    fontSize: 12,
    fontWeight: "800",
  },
  metaLabel: {
    color: C.gold,
    fontSize: 8,
    letterSpacing: 0.8,
    marginTop: 4,
    fontWeight: "700",
  },
  memberRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 14,
    paddingBottom: 4,
  },
  memberName: {
    color: C.cream,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 5,
  },
  memberId: {
    color: C.cream,
    fontSize: 11,
    fontWeight: "700",
    marginTop: 5,
  },
  lockStrip: {
    backgroundColor: "#F4E8C7",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  unlockedStrip: {
    backgroundColor: "#E3F1E2",
  },
  lockIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  lockTextWrap: {
    flex: 1,
  },
  lockTitle: {
    color: C.green,
    fontSize: 12,
    fontWeight: "900",
  },
  lockSubtitle: {
    color: "#596B58",
    fontSize: 9,
    marginTop: 3,
  },
});
