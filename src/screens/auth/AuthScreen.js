import React, { useState, useEffect, useRef } from "react";
import {
  Text,
  ScrollView,
  Animated,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { C } from "../../theme/colors";
import { st } from "../../theme/styles";
import { useApp } from "../../context/AppContext";
import { Btn } from "../../components/Btn";
import { Field } from "../../components/Field";
import { FadeIn } from "../../components/FadeIn";
import { ZonePicker } from "../../components/ZonePicker";

export default function AuthScreen() {
  const { users, save } = useApp();
  const [mode, setMode] = useState("login"); // login | signup | forgot
  const [f, setF] = useState({
    email: "",
    phone: "",
    password: "",
    address: "",
    zone: "A",
  });
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));
  const logo = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(logo, {
      toValue: 1,
      useNativeDriver: true,
      bounciness: 14,
    }).start();
  }, []);

  const submit = () => {
    const email = f.email.trim().toLowerCase();
    if (mode === "forgot") {
      if (!users.find((u) => u.email === email))
        return Alert.alert(
          "Email not found",
          "Check the email you registered with.",
        );
      return Alert.alert(
        "Reset link sent",
        `We sent a reset link and OTP to ${email}.`,
        [{ text: "OK", onPress: () => setMode("login") }],
      );
    }
    if (mode === "login") {
      const u = users.find(
        (x) => x.email === email && x.password === f.password,
      );
      return u
        ? save({ user: u })
        : Alert.alert("Login failed", "Email or password is incorrect.");
    }
    if (
      !/\S+@\S+\.\S+/.test(email) ||
      f.phone.length < 10 ||
      f.password.length < 6 ||
      !f.address.trim()
    )
      return Alert.alert(
        "Almost there",
        "Enter a valid email, 10-digit phone, 6+ character password and your address.",
      );
    if (users.find((u) => u.email === email))
      return Alert.alert("Already registered", "Try logging in instead.");
    const u = {
      name: "",
      gender: "",
      email,
      phone: f.phone,
      password: f.password,
      address: { text: f.address, zone: f.zone },
    };
    save({ users: [...users, u], user: u });
  };

  return (
    <LinearGradient colors={[C.green, C.green2]} style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={{ padding: 24, paddingTop: 80 }}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View
            style={{
              transform: [{ scale: logo }],
              opacity: logo,
              marginBottom: 28,
            }}
          >
            <Text style={{ fontSize: 56 }}>🍱</Text>
            <Text style={st.brand}>Dabba Daily</Text>
            <Text style={{ color: "#BFE3D3", fontSize: 15, marginTop: 4 }}>
              Ghar ka khana, at your door.
            </Text>
          </Animated.View>
          <FadeIn delay={150} style={[st.sheet]}>
            <Text style={st.h1}>
              {mode === "login"
                ? "Welcome back"
                : mode === "signup"
                  ? "Create your account"
                  : "Reset password"}
            </Text>
            <Field
              icon="mail-outline"
              placeholder="Email"
              autoCapitalize="none"
              keyboardType="email-address"
              value={f.email}
              onChangeText={set("email")}
            />
            {mode === "signup" && (
              <Field
                icon="call-outline"
                placeholder="Phone number"
                keyboardType="number-pad"
                maxLength={10}
                value={f.phone}
                onChangeText={set("phone")}
              />
            )}
            {mode !== "forgot" && (
              <Field
                icon="lock-closed-outline"
                placeholder={mode === "signup" ? "Create password" : "Password"}
                secureTextEntry
                value={f.password}
                onChangeText={set("password")}
              />
            )}
            {mode === "signup" && (
              <>
                <Field
                  icon="location-outline"
                  placeholder="Delivery address"
                  multiline
                  value={f.address}
                  onChangeText={set("address")}
                />
                <Text style={st.label}>Your delivery zone</Text>
                <ZonePicker value={f.zone} onChange={set("zone")} />
              </>
            )}
            <Btn
              title={
                mode === "login"
                  ? "Log in"
                  : mode === "signup"
                    ? "Create account"
                    : "Send reset link"
              }
              onPress={submit}
              style={{ marginTop: 8 }}
            />
            {mode === "login" && (
              <Text style={st.link} onPress={() => setMode("forgot")}>
                Forgot password?
              </Text>
            )}
            <Text
              style={st.link}
              onPress={() => setMode(mode === "login" ? "signup" : "login")}
            >
              {mode === "login" ? "New here? Sign up" : "Back to log in"}
            </Text>
          </FadeIn>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
