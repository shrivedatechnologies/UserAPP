import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Alert,
} from "react-native";

import { useApp } from "../../context/AppContext";
import { ZonePicker } from "../../components/ZonePicker";
import { authStyles as s } from "./AuthScreen.styles";

export default function AuthScreen() {
  const { users, save } = useApp();

  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);

  const [f, setF] = useState({
    email: "",
    phone: "",
    password: "",
    address: "",
    zone: "A",
  });

  const update = (key, value) =>
    setF((prev) => ({ ...prev, [key]: value }));

  const switchMode = (next) => {
    setMode(next);
    setShowPassword(false);
  };

  const submit = () => {
    const email = f.email.trim().toLowerCase();

    if (!email) {
      return Alert.alert("Email required", "Enter your email address.");
    }

    if (mode === "forgot") {
      const exists = users.some((u) => u.email === email);

      return Alert.alert(
        exists ? "Reset service required" : "Email not found",
        exists
          ? "Connect a password-reset service to send a real reset link."
          : "Check your registered email."
      );
    }

    // if (mode === "login") {
    //   const user = users.find(
    //     (u) => u.email === email && u.password === f.password
    //   );

    //   return user
    //     ? save({ user })
    //     : Alert.alert("Login failed", "Incorrect email or password.");
    // }

    // this is demo data for login
    if (mode === "login") {
      const demoUser = {
        id: "demo-user-001",
        name: "Demo User",
        gender: "",
        email: "user@gmail.com",
        phone: "9876543210",
        password: "123456",
        address: {
          text: "Demo Address, Main Road",
          zone: "A",
        },
      };

      const user =
        email === "user@gmail.com" && f.password === "123456"
          ? demoUser
          : users.find(
            (u) => u.email === email && u.password === f.password
          );

      return user
        ? save({ user })
        : Alert.alert(
          "Login failed",
          "Use user@gmail.com and password 123456 for demo login."
        );
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return Alert.alert("Invalid email", "Enter a valid email address.");
    }

    if (!/^\d{10}$/.test(f.phone)) {
      return Alert.alert("Invalid phone", "Enter a 10-digit phone number.");
    }

    if (f.password.length < 6) {
      return Alert.alert("Password too short", "Use at least 6 characters.");
    }

    if (!f.address.trim()) {
      return Alert.alert("Address required", "Enter your delivery address.");
    }

    if (users.some((u) => u.email === email)) {
      return Alert.alert("User Account exists", "Please log in instead.");
    }

    const user = {
      name: "",
      gender: "",
      email,
      phone: f.phone,
      password: f.password,
      address: {
        text: f.address.trim(),
        zone: f.zone,
      },
    };

    save({ users: [...users, user], user });
  };


  return (
    <View style={s.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFDF8" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Brand header */}
          <View style={s.topBar}>
            <View style={s.brandRow}>
              <View style={s.logo}>
                <Text style={s.logoText}>🍱</Text>
              </View>

              <View>
                <Text style={s.brand}>Lunch Pass</Text>
                <Text style={s.brandSub}>GOOD FOOD, EVERY DAY</Text>
              </View>
            </View>

            <View style={s.deliveryBadge}>
              <Text style={s.deliveryBadgeText}>FRESH DAILY</Text>
            </View>
          </View>

          {/* Compact headline */}
          <View style={s.hero}>
            <Text style={s.eyebrow}>YOUR DAILY FOOD FIX</Text>
            <Text style={s.heading}>
              Hungry?{"\n"}
              <Text style={s.headingAccent}>We've got you.</Text>
            </Text>
            <Text style={s.description}>
              Homestyle meals delivered fresh{"\n"}
              to your doorstep.
            </Text>
          </View>

          {/* Authentication */}
          <View style={s.card}>
            {mode !== "forgot" && (
              <View style={s.tabs}>
                {["login", "signup"].map((item) => (
                  <Pressable
                    key={item}
                    onPress={() => switchMode(item)}
                    style={[
                      s.tab,
                      mode === item && s.activeTab,
                    ]}
                  >
                    <Text
                      style={[
                        s.tabText,
                        mode === item && s.activeTabText,
                      ]}
                    >
                      {item === "login" ? "Log In" : "Sign Up"}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}

            <Text style={s.formTitle}>
              {mode === "login"
                ? "Welcome back!"
                : mode === "signup"
                  ? "Join the family"
                  : "Reset password"}
            </Text>

            <Text style={s.formSubtitle}>
              {mode === "login"
                ? "Enter your details to continue."
                : mode === "signup"
                  ? "Create an account to get started."
                  : "Enter your registered email address."}
            </Text>

            <Input
              label="EMAIL ADDRESS"
              value={f.email}
              onChangeText={(v) => update("email", v)}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            {mode === "signup" && (
              <Input
                label="PHONE NUMBER"
                value={f.phone}
                onChangeText={(v) =>
                  update("phone", v.replace(/\D/g, ""))
                }
                placeholder="10-digit mobile number"
                keyboardType="phone-pad"
              />
            )}

            {mode !== "forgot" && (
              <View>
                <Text style={s.label}>PASSWORD</Text>
                <View style={s.passwordRow}>
                  <TextInput
                    style={s.passwordInput}
                    value={f.password}
                    onChangeText={(v) => update("password", v)}
                    placeholder={
                      mode === "signup"
                        ? "At least 6 characters"
                        : "Enter your password"
                    }
                    placeholderTextColor="#A1A397"
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                  />

                  <Pressable
                    onPress={() => setShowPassword((v) => !v)}
                    hitSlop={10}
                  >
                    <Text style={s.showPassword}>
                      {showPassword ? "HIDE" : "SHOW"}
                    </Text>
                  </Pressable>
                </View>
              </View>
            )}

            {mode === "signup" && (
              <>
                <Input
                  label="DELIVERY ADDRESS"
                  value={f.address}
                  onChangeText={(v) => update("address", v)}
                  placeholder="House, street, area"
                />

                <Text style={s.label}>DELIVERY ZONE</Text>
                <View style={{ marginBottom: 12 }}>
                  <ZonePicker
                    value={f.zone}
                    onChange={(v) => update("zone", v)}
                  />
                </View>
              </>
            )}

            {mode === "login" && (
              <Pressable onPress={() => switchMode("forgot")}>
                <Text style={s.forgot}>Forgot password?</Text>
              </Pressable>
            )}

            <Pressable
              onPress={submit}
              style={({ pressed }) => [
                s.button,
                { opacity: pressed ? 0.82 : 1 },
              ]}
            >
              <Text style={s.buttonText}>
                {mode === "login"
                  ? "Log In"
                  : mode === "signup"
                    ? "Create Account"
                    : "Continue"}
              </Text>
              <Text style={s.buttonArrow}>→</Text>
            </Pressable>

            <View style={s.footer}>
              <Text style={s.footerText}>
                {mode === "login"
                  ? "New to Dabba Daily? "
                  : mode === "signup"
                    ? "Already have an account? "
                    : "Remember your password? "}

                <Text
                  style={s.footerLink}
                  onPress={() =>
                    switchMode(mode === "login" ? "signup" : "login")
                  }
                >
                  {mode === "login" ? "Sign up" : "Log in"}
                </Text>
              </Text>
            </View>
          </View>

          <Text style={s.bottomNote}>
            MADE WITH ❤️ FOR FOOD LOVERS
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const Input = ({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  autoCapitalize = "sentences",
}) => (
  <View>
    <Text style={s.label}>{label}</Text>
    <TextInput
      style={s.input}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor="#A1A397"
      autoCapitalize={autoCapitalize}
    />
  </View>
);