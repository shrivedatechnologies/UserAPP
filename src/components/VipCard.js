import React, { useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { C } from "../theme/colors";
import { st } from "../theme/styles";
import { fmtDate, vipStatus } from "../utils/helpers";
import { Press } from "./Press";

export function VipCard({ vip, locked, onUnlock }) {
  const s = vip ? vipStatus(vip) : { color: "#2FBF8A", label: "" };
  const glow = useRef(new Animated.Value(0)).current;
  const reveal = useRef(new Animated.Value(locked ? 0 : 1)).current;
  useEffect(() => {
    Animated.timing(reveal, {
      toValue: locked ? 0 : 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [locked]);
  useEffect(() => {
    if (!vip || s.key === "active") return;
    const l = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, {
          toValue: 1,
          duration: 1100,
          useNativeDriver: false,
        }),
        Animated.timing(glow, {
          toValue: 0.3,
          duration: 1100,
          useNativeDriver: false,
        }),
      ]),
    );
    l.start();
    return () => l.stop();
  }, [s.key]);
  const bordered = vip && !locked && s.key !== "active";
  return (
    <Animated.View
      style={[
        st.vip,
        bordered && {
          borderWidth: 3,
          borderColor: s.color,
          shadowColor: s.color,
          shadowOpacity: glow,
          shadowRadius: 22,
          elevation: 14,
        },
      ]}
    >
      <LinearGradient
        colors={["#0E3B2E", "#1F7A5B", "#0E3B2E"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={st.vipIn}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text
            style={{
              color: C.gold,
              fontWeight: "900",
              fontSize: 18,
              letterSpacing: 1,
            }}
          >
            VIP TIFFIN
          </Text>
          <Ionicons
            name="wifi"
            size={22}
            color="#fff"
            style={{ transform: [{ rotate: "90deg" }] }}
          />
        </View>
        <View style={st.chipIc} />
        {locked ? (
          <View style={{ flex: 1, justifyContent: "flex-end" }}>
            <Text style={st.cardNum}>•••• •••• •••• ••••</Text>
            <Text style={{ color: "#BFE3D3", marginVertical: 6 }}>
              Valid thru ••/•• Tiffins left ••
            </Text>
            <Press onPress={onUnlock} style={st.unlock}>
              <Ionicons name="lock-closed" size={16} color={C.green} />
              <Text
                style={{ color: C.green, fontWeight: "800", marginLeft: 6 }}
              >
                {vip ? "Enter card password" : "Unlock Your Card"}
              </Text>
            </Press>
          </View>
        ) : (
          <Animated.View
            style={{ flex: 1, justifyContent: "flex-end", opacity: reveal }}
          >
            <Text style={st.cardNum}>
              {vip.number.replace(/(.{4})/g, "$1  ").trim()}
            </Text>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginTop: 8,
              }}
            >
              <View>
                <Text style={st.cap}>VALID THRU</Text>
                <Text style={st.val}>{fmtDate(vip.expiresAt)}</Text>
              </View>
              <View>
                <Text style={st.cap}>TIFFINS LEFT</Text>
                <Text style={[st.val, { fontSize: 26, color: s.color }]}>
                  {vip.tiffinsLeft}
                </Text>
              </View>
              <View style={[st.badge, { backgroundColor: s.color }]}>
                <Text
                  style={{ fontWeight: "800", color: "#000", fontSize: 12 }}
                >
                  {s.label}
                </Text>
              </View>
            </View>
          </Animated.View>
        )}
      </LinearGradient>
    </Animated.View>
  );
}
