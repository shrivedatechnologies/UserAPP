
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Modal,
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
  red: "#C74747",
};

const DETAIL_ITEMS = [
  { key: "name", title: "Full name", icon: "person-outline" },
  { key: "phone", title: "Mobile number", icon: "call-outline" },
  { key: "email", title: "Email address", icon: "mail-outline" },
  { key: "gender", title: "Gender", icon: "people-outline" },
  { key: "text", title: "Delivery address", icon: "location-outline" },
  { key: "zone", title: "Delivery zone", icon: "navigate-outline" },
];

const MENU_ITEMS = [
  {
    title: "My orders",
    subtitle: "Track and manage your orders",
    icon: "receipt-outline",
    screen: "Orders",
  },
  {
    title: "Dabba Daily VIP",
    subtitle: "Explore membership benefits",
    icon: "diamond-outline",
    screen: "VIP",
  },
  {
    title: "Manage addresses",
    subtitle: "Your saved delivery locations",
    icon: "location-outline",
    screen: "Address",
  },
];

const getProfile = (user) => ({
  name: user?.name || "",
  phone: user?.phone || "",
  email: user?.email || "",
  gender: user?.gender || "",
  text: user?.address?.text || user?.text || "",
  zone: user?.address?.zone || user?.zone || "",
});

export default function ProfileScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { user, users = [], save } = useApp();

  const [p, setP] = useState(() => getProfile(user));
  const [editingField, setEditingField] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setP(getProfile(user));
  }, [user]);

  const updateValue = (key, value) => {
    setP((prev) => ({ ...prev, [key]: value }));
  };

  const openField = (key) => {
    setP(getProfile(user));
    setEditingField(key);
  };

  const cancelField = () => {
    setP(getProfile(user));
    setEditingField(null);
  };

  const saveField = async () => {
    const key = editingField;

    if (!key || saving) return;

    const value = String(p[key] ?? "").trim();

    if (key === "name" && !value) {
      Alert.alert("Required", "Please enter your name.");
      return;
    }

    if (key === "phone" && value && !/^\d{10}$/.test(value)) {
      Alert.alert(
        "Invalid number",
        "Enter a valid 10-digit mobile number."
      );
      return;
    }

    if (
      key === "email" &&
      value &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      Alert.alert("Invalid email", "Enter a valid email address.");
      return;
    }

    setSaving(true);

    try {
      const updatedUser = { ...user };

      if (key === "text" || key === "zone") {
        const updatedAddress = {
          ...(user?.address || {}),
          text: user?.address?.text || user?.text || "",
          zone: user?.address?.zone || user?.zone || "",
          [key]: value,
        };

        updatedUser.address = updatedAddress;
        updatedUser.text = updatedAddress.text;
        updatedUser.zone = updatedAddress.zone;
      } else {
        updatedUser[key] = value;
      }

      const updatedUsers = users.map((item) => {
        const isCurrentUser =
          (user?.email && item.email === user.email) ||
          (user?.phone && item.phone === user.phone);

        return isCurrentUser
          ? { ...item, ...updatedUser }
          : item;
      });

      await save({
        user: updatedUser,
        users: updatedUsers,
      });

      setEditingField(null);

      const title =
        DETAIL_ITEMS.find((item) => item.key === key)?.title ||
        "Details";

      Alert.alert("Success", `${title} updated.`);
    } catch (error) {
      Alert.alert(
        "Error",
        "Could not save your changes. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const logout = () => {
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: () => save({ user: null }),
      },
    ]);
  };

  const openScreen = (screen) => {
    const routeNames = navigation.getState()?.routeNames || [];

    if (routeNames.includes(screen)) {
      navigation.navigate(screen);
    } else {
      Alert.alert(
        "Coming soon",
        "This section will be available soon."
      );
    }
  };

  const displayName = p.name.trim() || "Guest User";
  const initial = displayName.charAt(0).toUpperCase();

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).getFullYear()
    : null;

  const displayValue = (key) => {
    if (key === "zone") {
      return p.zone ? `Zone ${p.zone}` : "Select delivery zone";
    }

    return (
      p[key] ||
      (key === "text"
        ? "Add delivery address"
        : key === "gender"
          ? "Select gender"
          : "Add your details")
    );
  };

  const renderFieldEditor = () => {
    if (!editingField) return null;

    const key = editingField;
    const item = DETAIL_ITEMS.find((field) => field.key === key);

    return (
      <View>
        {key === "gender" ? (
          <View style={s.genderRow}>
            {["Male", "Female", "Other"].map((gender) => (
              <Pressable
                key={gender}
                onPress={() => updateValue("gender", gender)}
                style={[
                  s.genderChip,
                  p.gender === gender && s.genderChipActive,
                ]}
              >
                <Text
                  style={[
                    s.genderText,
                    p.gender === gender && s.genderTextActive,
                  ]}
                >
                  {gender}
                </Text>
              </Pressable>
            ))}
          </View>
        ) : key === "zone" ? (
          <ZonePicker
            value={p.zone}
            onChange={(value) => updateValue("zone", value)}
          />
        ) : (
          <TextInput
            autoFocus
            value={p[key]}
            onChangeText={(value) => updateValue(key, value)}
            placeholder={
              key === "name"
                ? "Enter your full name"
                : key === "phone"
                  ? "Enter 10-digit mobile number"
                  : key === "email"
                    ? "Enter your email"
                    : "Enter house number, street, landmark..."
            }
            placeholderTextColor="#A1A8A0"
            keyboardType={
              key === "phone"
                ? "phone-pad"
                : key === "email"
                  ? "email-address"
                  : "default"
            }
            autoCapitalize={key === "email" ? "none" : "sentences"}
            maxLength={key === "phone" ? 10 : undefined}
            multiline={key === "text"}
            textAlignVertical={key === "text" ? "top" : "center"}
            style={[
              s.input,
              key === "text" && s.addressInput,
            ]}
          />
        )}

        <View style={s.formActions}>
          <Pressable
            onPress={cancelField}
            disabled={saving}
            style={s.cancelButton}
          >
            <Text style={s.cancelButtonText}>Cancel</Text>
          </Pressable>

          <Pressable
            onPress={saveField}
            disabled={saving}
            style={[
              s.saveButton,
              saving && s.disabledButton,
            ]}
          >
            <Text style={s.saveButtonText}>
              {saving ? "Saving..." : "Save changes"}
            </Text>
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <View style={s.screen}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.green}
      />

      <KeyboardAvoidingView
        style={s.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            s.scrollContent,
            {
              paddingBottom: Math.max(insets.bottom, 20) + 24,
            },
          ]}
        >
          {/* Profile header */}
          <View
            style={[
              s.hero,
              { paddingTop: Math.max(insets.top, 18) + 12 },
            ]}
          >
            <View style={s.heroTop}>
              <View>
                <Text style={s.eyebrow}>DABBA DAILY</Text>
                <Text style={s.heroTitle}>My profile</Text>
              </View>
            </View>

            <View style={s.identity}>
              <View style={s.avatar}>
                <Text style={s.avatarText}>{initial}</Text>

                <View style={s.avatarBadge}>
                  <Ionicons
                    name="checkmark"
                    size={12}
                    color={COLORS.white}
                  />
                </View>
              </View>

              <View style={s.identityInfo}>
                <Text style={s.profileName} numberOfLines={1}>
                  {displayName}
                </Text>

                <Text style={s.profileContact} numberOfLines={1}>
                  {p.phone || p.email || "Add your contact details"}
                </Text>

                <View style={s.memberPill}>
                  <Ionicons
                    name="leaf"
                    size={12}
                    color={COLORS.green}
                  />
                  <Text style={s.memberPillText}>
                    {memberSince
                      ? `Member since ${memberSince}`
                      : "Dabba Daily member"}
                  </Text>
                </View>
              </View>
            </View>

            <View style={s.heroFooter}>
              <View style={s.heroFooterItem}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={17}
                  color="#D9ECDD"
                />
                <Text style={s.heroFooterText}>Your account</Text>
              </View>

              <View style={s.heroFooterDivider} />

              <View style={s.heroFooterItem}>
                <Ionicons
                  name="heart-outline"
                  size={17}
                  color="#D9ECDD"
                />
                <Text style={s.heroFooterText}>Made with care</Text>
              </View>
            </View>
          </View>

          {/* Personal details */}
          <View style={s.body}>
            <View style={s.sectionHeading}>
              <View>
                <Text style={s.sectionTitle}>Personal details</Text>
                <Text style={s.sectionSubtitle}>
                  Tap a field to edit only that field
                </Text>
              </View>
            </View>

            <View style={s.card}>
              {DETAIL_ITEMS.map((item, index) => (
                <Pressable
                  key={item.key}
                  onPress={() => openField(item.key)}
                  style={[
                    s.detailRow,
                    index === DETAIL_ITEMS.length - 1 && s.lastRow,
                  ]}
                >
                  <View style={s.rowIcon}>
                    <Ionicons
                      name={item.icon}
                      size={20}
                      color={COLORS.green}
                    />
                  </View>

                  <View style={s.rowContent}>
                    <Text style={s.rowLabel}>{item.title}</Text>
                    <Text
                      style={[
                        s.rowValue,
                        !p[item.key] && s.placeholderValue,
                      ]}
                      numberOfLines={1}
                    >
                      {displayValue(item.key)}
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color="#A1A8A0"
                  />
                </Pressable>
              ))}
            </View>

            {/* Account menu */}
            <View style={s.sectionHeading}>
              <View>
                <Text style={s.sectionTitle}>Your account</Text>
                <Text style={s.sectionSubtitle}>
                  Everything you need, just a tap away
                </Text>
              </View>
            </View>

            <View style={s.card}>
              {MENU_ITEMS.map((item, index) => (
                <Pressable
                  key={item.screen}
                  onPress={() => openScreen(item.screen)}
                  style={[
                    s.accountRow,
                    index === MENU_ITEMS.length - 1 && s.lastRow,
                  ]}
                >
                  <View style={s.rowIcon}>
                    <Ionicons
                      name={item.icon}
                      size={21}
                      color={COLORS.green}
                    />
                  </View>

                  <View style={s.rowContent}>
                    <Text style={s.accountTitle}>{item.title}</Text>
                    <Text style={s.rowSubtitle}>{item.subtitle}</Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color="#A1A8A0"
                  />
                </Pressable>
              ))}
            </View>

            {/* Support */}
            <Pressable
              onPress={() =>
                Alert.alert(
                  "Help & Support",
                  "Need help with your order? Please contact our support team."
                )
              }
              style={s.supportCard}
            >
              <View style={s.supportIcon}>
                <Ionicons
                  name="headset-outline"
                  size={23}
                  color={COLORS.green}
                />
              </View>

              <View style={s.supportContent}>
                <Text style={s.supportTitle}>Need a little help?</Text>
                <Text style={s.supportSubtitle}>
                  We're here for you and your dabba.
                </Text>
              </View>

              <Ionicons
                name="arrow-forward"
                size={20}
                color={COLORS.green}
              />
            </Pressable>

            {/* Logout */}
            <Pressable onPress={logout} style={s.logoutButton}>
              <Ionicons
                name="log-out-outline"
                size={21}
                color={COLORS.red}
              />
              <Text style={s.logoutText}>Log out</Text>
            </Pressable>

            {/* Footer */}
            <View style={s.footer}>
              <View style={s.footerLogo}>
                <Ionicons
                  name="leaf"
                  size={16}
                  color={COLORS.green}
                />
              </View>

              <Text style={s.footerBrand}>Dabba Daily</Text>
              <Text style={s.footerTagline}>
                Fresh meals. Happy days.
              </Text>
              <Text style={s.version}>
                Made with care · Version 1.0.0
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Centered field-edit popup */}
        <Modal
          visible={Boolean(editingField)}
          transparent
          animationType="fade"
          statusBarTranslucent
          onRequestClose={cancelField}
        >
          <KeyboardAvoidingView
            style={popupStyles.overlay}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
          >
            <Pressable
              style={popupStyles.backdrop}
              onPress={cancelField}
            />

            <View style={popupStyles.popup}>
              <View style={popupStyles.header}>
                <View style={popupStyles.headingIcon}>
                  <Ionicons
                    name="create-outline"
                    size={22}
                    color={COLORS.green}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={popupStyles.title}>
                    Edit{" "}
                    {DETAIL_ITEMS.find(
                      (item) => item.key === editingField
                    )?.title || "details"}
                  </Text>

                  <Text style={popupStyles.subtitle}>
                    Update only this field
                  </Text>
                </View>

                <Pressable
                  onPress={cancelField}
                  disabled={saving}
                  style={popupStyles.closeButton}
                  accessibilityRole="button"
                  accessibilityLabel="Close editor"
                >
                  <Ionicons
                    name="close"
                    size={22}
                    color={COLORS.ink}
                  />
                </Pressable>
              </View>

              {renderFieldEditor()}
            </View>
          </KeyboardAvoidingView>
        </Modal>
      </KeyboardAvoidingView>
    </View>
  );
}

const popupStyles = {
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  backdrop: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(0, 0, 0, 0.55)",
  },
  popup: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: COLORS.cream,
    borderRadius: 24,
    padding: 18,
    elevation: 12,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    gap: 12,
  },
  headingIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: COLORS.greenLight,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.ink,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 12,
    color: COLORS.muted,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.greenLight,
    alignItems: "center",
    justifyContent: "center",
  },
};
