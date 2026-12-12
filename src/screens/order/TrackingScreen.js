import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  Animated,
  BackHandler,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { C } from "../../theme/colors";
import { st } from "../../theme/styles";
import { useApp } from "../../context/AppContext";
import { useOrderTracking } from "../../hooks/useOrderTracking";
import { Btn } from "../../components/Btn";
import { Field } from "../../components/Field";
import { FadeIn } from "../../components/FadeIn";
import { Row } from "../../components/Row";

export default function TrackingScreen() {
  const { activeOrder, save } = useApp();
  const live = useOrderTracking(activeOrder.id);
  const [riderCode, setRiderCode] = useState("");
  const [now, setNow] = useState(Date.now());
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 3000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);
  useEffect(() => {
    if (live.status === "DELIVERED") save({ activeOrder: null });
  }, [live.status]); // rider confirmed the code
  useEffect(() => {
    // block hardware back while locked
    const h = BackHandler.addEventListener("hardwareBackPress", () => true);
    return () => h.remove();
  }, []);

  const steps = [
    "Order placed",
    "Being prepared",
    "Out for delivery",
    "Arriving now",
  ];
  const liveStage = { PLACED: 0, ASSIGNED: 1, PICKED_UP: 2 }[live.status];
  const stage =
    liveStage ?? Math.min(3, Math.floor((now - activeOrder.placedAt) / 20000)); // demo timing; drive from backend status in production
  const verify = () => {
    // In production the RIDER app submits the code to your server; the server then clears the order.
    if (riderCode === activeOrder.code) {
      save({ activeOrder: null });
    } else Alert.alert("Wrong code", "Ask the customer for the 4-digit code.");
  };

  return (
    <LinearGradient colors={[C.green, C.green2]} style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingTop: 70 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={{ color: "#BFE3D3" }}>Order #{activeOrder.id}</Text>
        <Text
          style={{
            color: "#fff",
            fontSize: 26,
            fontWeight: "900",
            marginBottom: 18,
          }}
        >
          {steps[stage]}
        </Text>
        <FadeIn style={[st.box, { backgroundColor: "#fff" }]}>
          <Text style={st.label}>Give this code to the rider</Text>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              gap: 10,
              marginVertical: 8,
            }}
          >
            {activeOrder.code.split("").map((d, i) => (
              <Animated.View
                key={i}
                style={[
                  st.digit,
                  {
                    transform: [
                      {
                        scale: pulse.interpolate({
                          inputRange: [0, 1],
                          outputRange: [1, 1.05],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <Text
                  style={{ fontSize: 32, fontWeight: "900", color: C.green }}
                >
                  {d}
                </Text>
              </Animated.View>
            ))}
          </View>
          <Text style={{ textAlign: "center", color: C.mute }}>
            Share it only when your tiffin is in your hands.
          </Text>
        </FadeIn>
        {live.location && (
          <View
            style={[st.box, { flexDirection: "row", alignItems: "center" }]}
          >
            <Ionicons name="bicycle" size={22} color={C.green2} />
            <Text style={{ marginLeft: 10, color: C.ink, fontWeight: "700" }}>
              Rider is on the way · live location on
            </Text>
          </View>
        )}
        <FadeIn delay={120} style={st.box}>
          {steps.map((s, i) => (
            <View
              key={s}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 9,
              }}
            >
              <Ionicons
                name={i <= stage ? "checkmark-circle" : "ellipse-outline"}
                size={22}
                color={i <= stage ? "#2FBF8A" : C.line}
              />
              <Text
                style={{
                  marginLeft: 12,
                  fontWeight: i === stage ? "800" : "500",
                  color: i <= stage ? C.ink : C.mute,
                }}
              >
                {s}
              </Text>
            </View>
          ))}
        </FadeIn>
        <View style={st.box}>
          <Row k={activeOrder.item.name} v={`₹${activeOrder.total}`} />
          <Text style={{ color: C.mute }} numberOfLines={2}>
            {activeOrder.address.text}
          </Text>
        </View>
        <View style={[st.box, { backgroundColor: "#FFF7E3" }]}>
          <Text style={st.label}>
            Rider simulator (dev only — remove in production)
          </Text>
          <Field
            placeholder="Rider enters 4-digit code"
            keyboardType="number-pad"
            maxLength={4}
            value={riderCode}
            onChangeText={setRiderCode}
          />
          <Btn title="Confirm delivery" kind="gold" onPress={verify} />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
