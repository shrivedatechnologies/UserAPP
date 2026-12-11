
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
  StatusBar,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useApp } from "../../context/AppContext";
import { ZonePicker } from "../../components/ZonePicker";
import { s } from "./ProfileScreen.styles";

const COLORS = {
  green: "#174A32",
  greenLight: "#E5F2E7",
  cream: "#FFF9F0",
  white: "#FFFFFF",
  ink: "#24352A",
  muted: "#818981",
  border: "#E8EAE3",
  gold: "#E6B75A",
  red: "#C74747",
};

const MENU_ITEMS = [
  {
    icon: "receipt-outline",
    title: "My orders",
    subtitle: "View your order history",
    screen: "Orders",
  },
  {
    icon: "card-outline",
    title: "Dabba Daily VIP",
    subtitle: "Explore membership benefits",
    screen: "VIP",
  },
  {
    icon: "location-outline",
    title: "Manage addresses",
    subtitle: "Your saved delivery location",
    screen: "Address",
  },
];

export default function ProfileScreen({ navigation }) {
  const { user, users, save } = useApp();
  const insets = useSafeAreaInsets();

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [p, setP] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    email: user?.email || "",
    gender: user?.gender || "",
    text: user?.address?.text || "",
    zone: user?.address?.zone || "A",
  });

  // Update form if the logged-in user changes.
  useEffect(() => {
    setP({
      name: user?.name || "",
      phone: user?.phone || "",
      email: user?.email || "",
      gender: user?.gender || "",
      text: user?.address?.text || "",
      zone: user?.address?.zone || "A",
    });
  }, [user]);

  const update = (key, value) => {
    setP((previous) => ({ ...previous, [key]: value }));
  };

  const initials = (p.name || p.email || "U")
    .trim()
    .charAt(0)
    .toUpperCase();

  const saveProfile = () => {
    if (!p.name.trim()) {
      Alert.alert("Name required", "Please enter your name.");
      return;
    }

    if (p.phone && !/^\d{10}$/.test(p.phone)) {
      Alert.alert(
        "Invalid mobile number",
        "Enter a valid 10-digit mobile number."
      );
      return;
    }

    if (
      p.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim())
    ) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    const updatedUser = {
      ...user,
      name: p.name.trim(),
      phone: p.phone.trim(),
      email: p.email.trim().toLowerCase(),
      gender: p.gender,
      address: {
        ...(user?.address || {}),
        text: p.text.trim(),
        zone: p.zone,
      },
    };

    const updatedUsers = (users || []).map((item) =>
      item.email === user?.email ? updatedUser : item
    );

    setSaving(true);

    try {
      save({ user: updatedUser, users: updatedUsers });
      setEditing(false);
      Alert.alert("Profile updated", "Your details have been saved.");
    } catch (error) {
      Alert.alert("Unable to save", "Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const cancelEditing = () => {
    setP({
      name: user?.name || "",
      phone: user?.phone || "",
      email: user?.email || "",
      gender: user?.gender || "",
      text: user?.address?.text || "",
      zone: user?.address?.zone || "A",
    });
    setEditing(false);
  };

  const logout = () => {
    Alert.alert(
      "Log out",
      "Are you sure you want to log out of Dabba Daily?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Log out",
          style: "destructive",
          onPress: () => save({ user: null }),
        },
      ]
    );
  };

  const openScreen = (screen) => {
    const route = navigation.getState()?.routeNames?.includes(screen);

    if (route) {
      navigation.navigate(screen);
    } else {
      Alert.alert(
        "Coming soon",
        "This section is not available yet."
      );
    }
  };

  const Field = ({
    label,
    value,
    onChangeText,
    placeholder,
    keyboardType,
    autoCapitalize,
    maxLength,
    multiline,
  }) => (
    <View style={s.fieldWrap}>
      <Text style={s.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        editable={editing}
        placeholder={placeholder || label}
        placeholderTextColor={COLORS.muted}
        keyboardType={keyboardType || "default"}
        autoCapitalize={autoCapitalize || "words"}
        maxLength={maxLength}
        multiline={multiline}
        textAlignVertical={multiline ? "top" : "center"}
        style={[
          s.input,
          !editing && s.readOnlyInput,
          multiline && s.multilineInput,
        ]}
      />
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={s.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.green}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingBottom: Math.max(insets.bottom, 20) + 24,
        }}
      >
        {/* Profile header */}
        <View style={[s.hero, { paddingTop: insets.top + 16 }]}>
          <View style={s.headerRow}>
            <View>
              <Text style={s.brand}>DABBA DAILY</Text>
              <Text style={s.headerTitle}>My Profile</Text>
            </View>

            <Pressable
              onPress={() =>
                editing ? cancelEditing() : setEditing(true)
              }
              style={s.editButton}
            >
              <Ionicons
                name={editing ? "close-outline" : "create-outline"}
                size={19}
                color={COLORS.green}
              />
              <Text style={s.editButtonText}>
                {editing ? "Cancel" : "Edit"}
              </Text>
            </Pressable>
          </View>

          <View style={s.identity}>
            <View style={s.avatar}>
              <Text style={s.avatarText}>{initials}</Text>
              <View style={s.onlineDot} />
            </View>

            <View style={s.identityText}>
              <Text style={s.userName} numberOfLines={1}>
                {p.name || "Welcome!"}
              </Text>
              <Text style={s.userEmail} numberOfLines={1}>
                {p.email || "Add your email address"}
              </Text>

              <View style={s.memberPill}>
                <Ionicons
                  name="shield-checkmark"
                  size={13}
                  color={COLORS.gold}
                />
                <Text style={s.memberText}>Dabba Daily member</Text>
              </View>
            </View>
          </View>

          <View style={s.headerDecoration} />
        </View>

        <View style={s.body}>
          {/* Personal information */}
          <View style={s.sectionHeading}>
            <View>
              <Text style={s.sectionTitle}>Personal details</Text>
              <Text style={s.sectionSubtitle}>
                Keep your information up to date
              </Text>
            </View>
            <Ionicons
              name="person-circle-outline"
              size={25}
              color={COLORS.green}
            />
          </View>

          <View style={s.card}>
            <Field
              label="Full name"
              value={p.name}
              onChangeText={(v) => update("name", v)}
              placeholder="Enter your name"
            />

            <Field
              label="Mobile number"
              value={p.phone}
              onChangeText={(v) => update("phone", v)}
              placeholder="10-digit mobile number"
              keyboardType="phone-pad"
              autoCapitalize="none"
              maxLength={10}
            />

            <Field
              label="Email address"
              value={p.email}
              onChangeText={(v) => update("email", v)}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={s.fieldLabel}>Gender</Text>
            <View style={s.genderRow}>
              {["Male", "Female", "Other"].map((gender) => {
                const selected = p.gender === gender;

                return (
                  <Pressable
                    key={gender}
                    disabled={!editing}
                    onPress={() => update("gender", gender)}
                    style={[
                      s.genderChip,
                      selected && s.genderSelected,
                      !editing && !selected && s.genderDisabled,
                    ]}
                  >
                    {selected && (
                      <Ionicons
                        name="checkmark-circle"
                        size={15}
                        color={COLORS.green}
                      />
                    )}
                    <Text
                      style={[
                        s.genderText,
                        selected && s.genderSelectedText,
                      ]}
                    >
                      {gender}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={s.addressHeading}>
              <Text style={s.fieldLabel}>Delivery address</Text>
              <Ionicons
                name="location"
                size={17}
                color={COLORS.green}
              />
            </View>

            <Field
              label="Street, area or landmark"
              value={p.text}
              onChangeText={(v) => update("text", v)}
              placeholder="Enter your full address"
              multiline
            />

            <Text style={s.fieldLabel}>Delivery zone</Text>
            <View pointerEvents={editing ? "auto" : "none"}>
              <ZonePicker
                value={p.zone}
                onChange={(v) => update("zone", v)}
              />
            </View>

            {editing && (
              <Pressable
                onPress={saveProfile}
                disabled={saving}
                style={[s.saveButton, saving && { opacity: 0.7 }]}
              >
                <Ionicons
                  name="checkmark-circle-outline"
                  size={20}
                  color="#FFFFFF"
                />
                <Text style={s.saveButtonText}>
                  {saving ? "Saving..." : "Save changes"}
                </Text>
              </Pressable>
            )}
          </View>

          {/* Useful app sections */}
          <View style={s.sectionHeading}>
            <View>
              <Text style={s.sectionTitle}>Your account</Text>
              <Text style={s.sectionSubtitle}>
                Everything you need, in one place
              </Text>
            </View>
          </View>

          <View style={s.menuCard}>
            {MENU_ITEMS.map((item, index) => (
              <Pressable
                key={item.title}
                onPress={() => openScreen(item.screen)}
                style={[
                  s.menuItem,
                  index === MENU_ITEMS.length - 1 && s.lastMenuItem,
                ]}
              >
                <View style={s.menuIcon}>
                  <Ionicons
                    name={item.icon}
                    size={22}
                    color={COLORS.green}
                  />
                </View>

                <View style={s.menuItemText}>
                  <Text style={s.menuTitle}>{item.title}</Text>
                  <Text style={s.menuSubtitle}>{item.subtitle}</Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={19}
                  color="#A1A8A0"
                />
              </Pressable>
            ))}
          </View>

          {/* Support */}
          <Pressable
            style={s.supportCard}
            onPress={() =>
              Alert.alert(
                "Customer support",
                "Please add your customer support phone number or email to connect customers with your team."
              )
            }
          >
            <View style={s.supportIcon}>
              <Ionicons
                name="headset-outline"
                size={24}
                color={COLORS.green}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.menuTitle}>Need help?</Text>
              <Text style={s.menuSubtitle}>
                Contact Dabba Daily support
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={19}
              color="#A1A8A0"
            />
          </Pressable>

          <Pressable style={s.logoutButton} onPress={logout}>
            <Ionicons
              name="log-out-outline"
              size={20}
              color={COLORS.red}
            />
            <Text style={s.logoutText}>Log out</Text>
          </Pressable>

          <Text style={s.version}>Dabba Daily · Made with ❤️</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

