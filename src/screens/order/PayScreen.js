
import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  View,
  Text,
  Animated,
  Easing,
  Alert,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { C } from "../../theme/colors";
import { rnd } from "../../utils/helpers";
import { useApp } from "../../context/AppContext";
import { Btn } from "../../components/Btn";
import { Header } from "../../components/Header";

import { s } from "./PayScreen.styles";

export default function PayScreen({ navigation }) {
  const { pending, setPending, save } = useApp();
  const { bottom } = useSafeAreaInsets();

  const [status, setStatus] = useState("idle");
  // idle | processing | done

  const spin = useRef(new Animated.Value(0)).current;
  const pop = useRef(new Animated.Value(0)).current;

  const paymentTimer = useRef(null);
  const successTimer = useRef(null);
  const processingLock = useRef(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;

      if (paymentTimer.current) {
        clearTimeout(paymentTimer.current);
      }

      if (successTimer.current) {
        clearTimeout(successTimer.current);
      }

      spin.stopAnimation();
      pop.stopAnimation();
    };
  }, [spin, pop]);

  const finishPayment = useCallback(() => {
    if (!pending) {
      processingLock.current = false;
      setPending(null);
      navigation.replace("Tabs");
      return;
    }

    if (pending.type === "single") {
      save({
        activeOrder: {
          id: rnd(6),
          item: pending.item,
          address: pending.address,
          total: pending.amount,
          code: rnd(4),
          placedAt: Date.now(),
        },
      });

      setPending(null);

      // Change "Orders" if your navigator uses another route name.
      navigation.replace("Tabs", {
        screen: "Orders",
      });
      return;
    }

    if (pending.type === "vip") {
      save({
        vip: {
          ...pending.vip,
          status: "active",
        },
      });

      setPending(null);
      navigation.replace("SetCardPassword");
      return;
    }

    Alert.alert(
      "Order information unavailable",
      "Please return and start checkout again."
    );
    setPending(null);
    navigation.goBack();
  }, [pending, save, setPending, navigation]);

  const pay = () => {
    if (processingLock.current) return;

    if (
      !pending ||
      !Number.isFinite(Number(pending.amount)) ||
      Number(pending.amount) <= 0
    ) {
      Alert.alert(
        "Payment unavailable",
        "Your checkout details are missing or invalid. Please start again."
      );
      return;
    }

    processingLock.current = true;
    setStatus("processing");

    spin.setValue(0);

    Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 900,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    /*
      DEMO ONLY:
      This timeout simulates a successful payment.
      It does NOT contact a payment gateway or verify a transaction.
      Replace this with your payment provider's checkout and
      server-verified payment result before releasing the app.
    */
    paymentTimer.current = setTimeout(() => {
      if (!mounted.current) return;

      spin.stopAnimation();
      setStatus("done");

      Animated.spring(pop, {
        toValue: 1,
        useNativeDriver: true,
        bounciness: 12,
      }).start();

      successTimer.current = setTimeout(() => {
        if (!mounted.current) return;
        finishPayment();
      }, 1300);
    }, 1800);
  };

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  if (!pending) {
    return (
      <View style={s.screen}>
        <Header title="Payment" onBack={navigation.goBack} />

        <View style={s.emptyState}>
          <Ionicons
            name="receipt-outline"
            size={54}
            color={C.green}
          />
          <Text style={s.emptyTitle}>No checkout found</Text>
          <Text style={s.emptyDescription}>
            Select a meal or membership before proceeding to payment.
          </Text>

          <Btn
            title="Go back"
            onPress={navigation.goBack}
            style={s.mainButton}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={s.screen}>
      <Header
        title="Secure checkout"
        onBack={status === "idle" ? navigation.goBack : undefined}
      />

      <View style={[s.content, { paddingBottom: Math.max(bottom, 16) + 16 }]}>
        {status === "idle" && (
          <>
            <View style={s.heroIcon}>
              <Ionicons
                name="shield-checkmark-outline"
                size={38}
                color={C.green}
              />
            </View>

            <Text style={s.heading}>Ready to pay?</Text>
            <Text style={s.subtitle}>
              Review your payment amount before continuing.
            </Text>

            <View style={s.amountCard}>
              <Text style={s.amountLabel}>Total amount payable</Text>
              <Text style={s.amount}>₹{Number(pending.amount).toFixed(2).replace(/\.00$/, "")}</Text>

              <View style={s.divider} />

              <View style={s.summaryRow}>
                <Text style={s.summaryLabel}>Payment for</Text>
                <Text style={s.summaryValue}>
                  {pending.type === "single"
                    ? pending.item?.name || "Meal order"
                    : "VIP monthly membership"}
                </Text>
              </View>

              <View style={s.summaryRow}>
                <Text style={s.summaryLabel}>Payment status</Text>
                <Text style={s.pendingLabel}>Not paid yet</Text>
              </View>
            </View>

            <View style={s.methodCard}>
              <Ionicons
                name="wallet-outline"
                size={23}
                color={C.green}
              />

              <View style={s.methodTextWrap}>
                <Text style={s.methodTitle}>Payment gateway</Text>
                <Text style={s.methodSubtitle}>
                  UPI, cards and net banking availability depends on your
                  configured payment provider.
                </Text>
              </View>
            </View>

            <Btn
              title={`Pay ₹${Number(pending.amount).toFixed(2).replace(/\.00$/, "")}`}
              onPress={pay}
              style={s.mainButton}
            />

            <Text style={s.disclaimer}>
              Demo mode: no real payment will be collected by this screen.
            </Text>
          </>
        )}

        {status === "processing" && (
          <View style={s.centerState}>
            <View style={s.processingIcon}>
              <Animated.View style={{ transform: [{ rotate }] }}>
                <Ionicons
                  name="sync-outline"
                  size={48}
                  color={C.green2 || C.green}
                />
              </Animated.View>
            </View>

            <Text style={s.stateTitle}>Processing payment</Text>
            <Text style={s.stateDescription}>
              Please wait while the demo checkout completes. Don't close
              the screen.
            </Text>

            <View style={s.loadingTrack}>
              <View style={s.loadingFill} />
            </View>
          </View>
        )}

        {status === "done" && (
          <Animated.View
            style={[
              s.centerState,
              { transform: [{ scale: pop }] },
            ]}
          >
            <View style={s.successIcon}>
              <Ionicons
                name="checkmark"
                size={55}
                color="#FFFFFF"
              />
            </View>

            <Text style={s.successTitle}>Demo payment successful!</Text>
            <Text style={s.stateDescription}>
              This is a simulated result, not confirmation of a real
              transaction. Finishing your checkout…
            </Text>

            <View style={s.receiptCard}>
              <Text style={s.receiptLabel}>Demo amount</Text>
              <Text style={s.receiptAmount}>
                ₹{Number(pending.amount).toFixed(2).replace(/\.00$/, "")}
              </Text>
              <Text style={s.receiptNote}>
                No payment has been collected.
              </Text>
            </View>
          </Animated.View>
        )}

        {status === "idle" && (
          <Pressable
            onPress={navigation.goBack}
            style={s.cancelButton}
            accessibilityRole="button"
          >
            <Text style={s.cancelText}>Cancel and go back</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
