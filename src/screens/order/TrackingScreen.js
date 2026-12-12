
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

  // Always call hooks unconditionally.
  const live = useOrderTracking(activeOrder?.id);

  const [riderCode, setRiderCode] = useState("");
  const [now, setNow] = useState(Date.now());

  const pulse = useRef(new Animated.Value(0)).current;

  // Update demo delivery progress.
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // Animate the delivery code.
  useEffect(() => {
    const animation = Animated.loop(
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
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [pulse]);

  // Prevent hardware back while tracking is active.
  useEffect(() => {
    if (!activeOrder) return;

    const handler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => true
    );

    return () => handler.remove();
  }, [activeOrder]);

  // Clear the active order when delivery is confirmed.
  useEffect(() => {
    if (
      activeOrder &&
      live.status === "DELIVERED"
    ) {
      save({ activeOrder: null });
    }
  }, [live.status, activeOrder, save]);

  // Handle missing active orders safely.
  if (!activeOrder) {
    return (
      <LinearGradient
        colors={[C.green, C.green2]}
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 24,
        }}
      >
        <Ionicons
          name="receipt-outline"
          size={64}
          color="#FFFFFF"
        />

        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 23,
            fontWeight: "900",
            marginTop: 18,
            textAlign: "center",
          }}
        >
          No active order
        </Text>

        <Text
          style={{
            color: "#D9F0E4",
            fontSize: 15,
            textAlign: "center",
            marginTop: 8,
            marginBottom: 24,
          }}
        >
          Your delivery tracking will appear here after placing an order.
        </Text>
      </LinearGradient>
    );
  }

  const steps = [
    "Order placed",
    "Being prepared",
    "Out for delivery",
    "Arriving now",
  ];

  const liveStage = {
    PLACED: 0,
    ASSIGNED: 1,
    PICKED_UP: 2,
    DELIVERED: 3,
  }[live.status];

  const stage =
    liveStage ??
    Math.min(
      3,
      Math.max(
        0,
        Math.floor(
          (now - Number(activeOrder.placedAt || now)) / 20000
        )
      )
    );

  // Support both multi-item and legacy single-item orders.
  const items =
    activeOrder.items ??
    (activeOrder.item ? [activeOrder.item] : []);

  const verify = () => {
    if (riderCode === String(activeOrder.code)) {
      save({ activeOrder: null });
    } else {
      Alert.alert(
        "Wrong code",
        "Please enter the correct 4-digit delivery code."
      );
    }
  };

  return (
    <LinearGradient
      colors={[C.green, C.green2]}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{
          padding: 20,
          paddingTop: 70,
          paddingBottom: 32,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Order status */}
        <Text style={{ color: "#BFE3D3" }}>
          Order #{activeOrder.id}
        </Text>

        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 26,
            fontWeight: "900",
            marginBottom: 18,
          }}
        >
          {steps[stage]}
        </Text>

        {/* Delivery verification code */}
        <FadeIn
          style={[
            st.box,
            { backgroundColor: "#FFFFFF" },
          ]}
        >
          <Text style={st.label}>
            Give this code to the rider
          </Text>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              gap: 10,
              marginVertical: 8,
            }}
          >
            {String(activeOrder.code || "0000")
              .split("")
              .map((digit, index) => (
                <Animated.View
                  key={index}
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
                    style={{
                      fontSize: 32,
                      fontWeight: "900",
                      color: C.green,
                    }}
                  >
                    {digit}
                  </Text>
                </Animated.View>
              ))}
          </View>

          <Text
            style={{
              textAlign: "center",
              color: C.mute,
            }}
          >
            Share it only when your tiffin is in your hands.
          </Text>
        </FadeIn>

        {/* Rider location */}
        {live.location && (
          <View
            style={[
              st.box,
              {
                flexDirection: "row",
                alignItems: "center",
              },
            ]}
          >
            <Ionicons
              name="bicycle"
              size={22}
              color={C.green2}
            />

            <Text
              style={{
                marginLeft: 10,
                color: C.ink,
                fontWeight: "700",
                flex: 1,
              }}
            >
              Rider is on the way · live location on
            </Text>
          </View>
        )}

        {/* Delivery progress */}
        <FadeIn delay={120} style={st.box}>
          {steps.map((step, index) => (
            <View
              key={step}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 9,
              }}
            >
              <Ionicons
                name={
                  index <= stage
                    ? "checkmark-circle"
                    : "ellipse-outline"
                }
                size={22}
                color={
                  index <= stage
                    ? "#2FBF8A"
                    : C.line
                }
              />

              <Text
                style={{
                  marginLeft: 12,
                  fontWeight:
                    index === stage ? "800" : "500",
                  color:
                    index <= stage ? C.ink : C.mute,
                  flex: 1,
                }}
              >
                {step}
              </Text>
            </View>
          ))}
        </FadeIn>

        {/* Multiple-item order summary */}
        <FadeIn delay={160} style={st.box}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "900",
              color: C.ink,
              marginBottom: 12,
            }}
          >
            Your order
          </Text>

          {items.length > 0 ? (
            items.map((item, index) => (
              <Row
                key={String(
                  item.id ?? `${item.name}-${index}`
                )}
                k={item.name || "Meal"}
                v={`₹${Number(item.price || 0)}`}
              />
            ))
          ) : (
            <Text style={{ color: C.mute }}>
              No item details available.
            </Text>
          )}

          <View
            style={{
              borderTopWidth: 1,
              borderTopColor: C.line,
              marginTop: 10,
              paddingTop: 10,
            }}
          >
            <Row
              k="Total payable"
              v={`₹${Number(activeOrder.total ?? activeOrder.amount ?? 0)}`}
            />
          </View>

          <Text
            style={{
              color: C.mute,
              marginTop: 10,
            }}
            numberOfLines={3}
          >
            {activeOrder.address?.text ||
              "No delivery address available"}
          </Text>
        </FadeIn>

        {/* Development-only rider simulator */}
        <View
          style={[
            st.box,
            { backgroundColor: "#FFF7E3" },
          ]}
        >
          <Text style={st.label}>
            Rider simulator (development only)
          </Text>

          <Field
            placeholder="Rider enters 4-digit code"
            keyboardType="number-pad"
            maxLength={4}
            value={riderCode}
            onChangeText={setRiderCode}
          />

          <Btn
            title="Confirm delivery"
            kind="gold"
            onPress={verify}
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
