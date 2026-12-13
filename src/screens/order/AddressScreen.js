
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { zoneOf } from "../../utils/helpers";
import { useApp } from "../../context/AppContext";

import { Btn } from "../../components/Btn";
import { Field } from "../../components/Field";
import { Header } from "../../components/Header";
import { FadeIn } from "../../components/FadeIn";
import { ZonePicker } from "../../components/ZonePicker";

import { s } from "./AddressScreen.styles";

export default function AddressScreen({ navigation, route }) {
  const { user, save, setPending } = useApp();
  const { top } = useSafeAreaInsets();

  const items =
    route?.params?.items ??
    (route?.params?.item ? [route.params.item] : []);

  const [edit, setEdit] = useState(false);
  const [addr, setAddr] = useState(
    user?.address || { text: "", zone: "" }
  );

  useEffect(() => {
    setAddr(user?.address || { text: "", zone: "" });
  }, [user?.address]);

  const zone = zoneOf(addr);
  const deliveryFee = Number(zone?.fee || 0);

  const itemPrice = items.reduce(
    (sum, item) => sum + Number(item?.price || 0),
    0
  );

  const total = itemPrice + deliveryFee;

  const updateAddress = (changes) => {
    setAddr((previous) => ({ ...previous, ...changes }));
  };

  const persist = () => {
    const text = addr?.text?.trim();

    if (!text) {
      Alert.alert("Address required", "Enter your complete delivery address.");
      return;
    }

    if (!addr?.zone) {
      Alert.alert("Select your zone", "Choose a delivery zone to calculate the fee.");
      return;
    }

    const updatedUser = {
      ...user,
      address: { ...addr, text },
    };

    save({ user: updatedUser });
    setAddr(updatedUser.address);
    setEdit(false);
  };

  const proceedToPay = () => {
    if (!items.length) {
      Alert.alert(
        "Items unavailable",
        "Go back and select your dishes again."
      );
      return;
    }

    if (!addr?.text?.trim()) {
      Alert.alert("Address required", "Add your delivery address first.");
      setEdit(true);
      return;
    }

    if (!addr?.zone) {
      Alert.alert("Zone required", "Choose your delivery zone first.");
      setEdit(true);
      return;
    }

    setPending({
      type: "single",
      items,
      address: { ...addr, text: addr.text.trim() },
      amount: total,
    });

    navigation.navigate("Pay");
  };

  return (
    <View style={[s.screen, { paddingTop: top }]}>
      <Header title="Checkout" onBack={navigation.goBack} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={s.content}
      >
        {/* Intro */}
        <FadeIn style={s.intro}>
          <View style={s.introTop}>
            <View style={s.introText}>
              <Text style={s.eyebrow}>ONE LAST STEP</Text>
              <Text style={s.heading}>Your dabba is almost there.</Text>
              <Text style={s.subtitle}>
                Confirm where and what you want delivered.
              </Text>
            </View>

            <View style={s.introIcon}>
              <Ionicons name="bicycle-outline" size={29} color="#E9C875" />
            </View>
          </View>

          <View style={s.progressTrack}>
            <View style={s.progressComplete} />
            <View style={s.progressCurrent} />
            <View style={s.progressRemaining} />
          </View>

          <View style={s.progressLabels}>
            <Text style={s.progressActiveText}>Address</Text>
            <Text style={s.progressLabel}>Payment</Text>
            <Text style={s.progressLabel}>Complete</Text>
          </View>
        </FadeIn>

        {/* Delivery address */}
        <FadeIn delay={60} style={s.card}>
          <View style={s.sectionHeader}>
            <View style={s.sectionIcon}>
              <Ionicons name="location" size={20} color="#1E6740" />
            </View>

            <View style={s.sectionHeading}>
              <Text style={s.sectionTitle}>Delivery address</Text>
              <Text style={s.sectionSubtitle}>
                Where should we bring your meal?
              </Text>
            </View>

            {!edit && (
              <Pressable
                onPress={() => setEdit(true)}
                accessibilityRole="button"
                style={s.editButton}
              >
                <Ionicons name="create-outline" size={15} color="#1E6740" />
                <Text style={s.editText}>
                  {addr?.text?.trim() ? "Edit" : "Add"}
                </Text>
              </Pressable>
            )}
          </View>

          {edit ? (
            <View style={s.editForm}>
              <Text style={s.inputLabel}>Complete address</Text>

              <Field
                icon="location-outline"
                multiline
                placeholder="House no., street, area, landmark..."
                value={addr?.text || ""}
                onChangeText={(text) => updateAddress({ text })}
              />

              <Text style={s.inputLabel}>Delivery zone</Text>

              <ZonePicker
                value={addr?.zone || ""}
                onChange={(selectedZone) =>
                  updateAddress({ zone: selectedZone })
                }
              />

              <View style={s.editActions}>
                <View style={s.actionButton}>
                  <Btn
                    kind="ghost"
                    title="Cancel"
                    onPress={() => {
                      setAddr(
                        user?.address || { text: "", zone: "" }
                      );
                      setEdit(false);
                    }}
                  />
                </View>

                <View style={s.actionButton}>
                  <Btn title="Save address" onPress={persist} />
                </View>
              </View>
            </View>
          ) : (
            <Pressable
              onPress={() => setEdit(true)}
              style={s.savedAddress}
              accessibilityRole="button"
              accessibilityLabel="Edit delivery address"
            >
              <View style={s.homeIcon}>
                <Ionicons name="home-outline" size={21} color="#1E6740" />
              </View>

              <View style={s.savedAddressInfo}>
                <Text style={s.addressType}>HOME / DELIVERY</Text>
                <Text style={s.addressText}>
                  {addr?.text?.trim() || "Add your delivery address"}
                </Text>

                <View style={s.zoneLine}>
                  <Ionicons
                    name="navigate-outline"
                    size={13}
                    color="#6D796A"
                  />
                  <Text style={s.zoneText}>
                    {zone?.name || "Delivery zone not selected"}
                  </Text>
                </View>
              </View>

              <Ionicons name="chevron-forward" size={18} color="#8A9686" />
            </Pressable>
          )}

          {!edit && (
            <View style={s.addressNotice}>
              <Ionicons
                name="information-circle-outline"
                size={15}
                color="#8D6B2A"
              />
              <Text style={s.noticeText}>
                Check your address before continuing to payment.
              </Text>
            </View>
          )}
        </FadeIn>

        {/* Order items */}
        <FadeIn delay={100} style={s.card}>
          <View style={s.sectionHeader}>
            <View style={s.sectionIcon}>
              <Ionicons name="restaurant-outline" size={20} color="#1E6740" />
            </View>

            <View style={s.sectionHeading}>
              <Text style={s.sectionTitle}>Your order</Text>
              <Text style={s.sectionSubtitle}>
                {items.length} {items.length === 1 ? "dish" : "dishes"} selected
              </Text>
            </View>

            <View style={s.itemCountBadge}>
              <Text style={s.itemCountText}>{items.length}</Text>
            </View>
          </View>

          {items.length === 0 ? (
            <View style={s.emptyOrder}>
              <Ionicons
                name="basket-outline"
                size={27}
                color="#8A9686"
              />
              <Text style={s.emptyOrderText}>
                No dishes selected. Go back to the menu to add meals.
              </Text>
            </View>
          ) : (
            items.map((item, index) => (
              <View
                key={String(item.id ?? `${item.name}-${index}`)}
                style={[
                  s.itemRow,
                  index === items.length - 1 && s.lastItemRow,
                ]}
              >
                <View style={s.foodIcon}>
                  <Text style={s.foodEmoji}>{item.emoji || "🍱"}</Text>
                </View>

                <View style={s.itemInfo}>
                  <Text style={s.itemName}>{item.name}</Text>
                  <Text style={s.itemCaption}>Freshly prepared</Text>
                </View>

                <Text style={s.itemPrice}>
                  ₹{Number(item.price || 0)}
                </Text>
              </View>
            ))
          )}

          <View style={s.billDivider} />

          <View style={s.billRow}>
            <Text style={s.billLabel}>Item subtotal</Text>
            <Text style={s.billValue}>₹{itemPrice}</Text>
          </View>

          <View style={s.billRow}>
            <View style={s.deliveryLabel}>
              <Ionicons name="bicycle-outline" size={16} color="#687866" />
              <Text style={s.billLabel}>Delivery fee</Text>
            </View>
            <Text style={s.billValue}>₹{deliveryFee}</Text>
          </View>

          <View style={s.feeNote}>
            <Ionicons
              name="checkmark-circle"
              size={14}
              color="#39794C"
            />
            <Text style={s.feeNoteText}>
              Calculated using your selected delivery zone.
            </Text>
          </View>

          <View style={s.totalBox}>
            <View>
              <Text style={s.totalLabel}>Total payable</Text>
              <Text style={s.totalCaption}>( Including delivery fee + 18% GST )</Text>
            </View>

            <Text style={s.totalPrice}>₹{total}</Text>
          </View>
        </FadeIn>

        {/* Payment CTA */}
        <FadeIn delay={140} style={s.bottomSection}>
          <View style={s.secureRow}>
            <View style={s.secureIcon}>
              <Ionicons name="shield-checkmark-outline" size={18} color="#1E6740" />
            </View>

            <View style={s.secureTextWrap}>
              <Text style={s.secureTitle}>Almost ready to order</Text>
              <Text style={s.secureText}>
                Confirm your details on the next step.
              </Text>
            </View>
          </View>

          <Btn
            title={`Continue to payment · ₹${total}`}
            onPress={proceedToPay}
          />

          <Pressable
            onPress={navigation.goBack}
            accessibilityRole="button"
            style={s.backButton}
          >
            <Ionicons name="arrow-back" size={15} color="#54705A" />
            <Text style={s.backText}>Back to menu</Text>
          </Pressable>
        </FadeIn>
      </ScrollView>
    </View>
  );
}
