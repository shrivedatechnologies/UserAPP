
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { C } from "../../theme/colors";
import { zoneOf } from "../../utils/helpers";
import { useApp } from "../../context/AppContext";

import { Btn } from "../../components/Btn";
import { Field } from "../../components/Field";
import { Header } from "../../components/Header";
import { FadeIn } from "../../components/FadeIn";
import { ZonePicker } from "../../components/ZonePicker";
import { Row } from "../../components/Row";

import { s } from "./AddressScreen.styles";

export default function AddressScreen({ navigation, route }) {
  const { user, save, setPending } = useApp();
  const { top } = useSafeAreaInsets();

  const item = route?.params?.item;

  const [edit, setEdit] = useState(false);
  const [addr, setAddr] = useState(
    user?.address || { text: "", zone: "" }
  );

  useEffect(() => {
    setAddr(user?.address || { text: "", zone: "" });
  }, [user?.address]);

  const zone = zoneOf(addr);
  const deliveryFee = Number(zone?.fee || 0);
  const itemPrice = Number(item?.price || 0);
  const total = itemPrice + deliveryFee;

  const updateAddress = (changes) => {
    setAddr((previous) => ({
      ...previous,
      ...changes,
    }));
  };

  const persist = () => {
    const text = addr?.text?.trim();

    if (!text) {
      Alert.alert(
        "Address required",
        "Enter your complete delivery address before saving."
      );
      return;
    }

    if (!addr?.zone) {
      Alert.alert(
        "Select your zone",
        "Please select a delivery zone to calculate the delivery charge."
      );
      return;
    }

    const updatedUser = {
      ...user,
      address: {
        ...addr,
        text,
      },
    };

    save({ user: updatedUser });
    setAddr(updatedUser.address);
    setEdit(false);
  };

  const proceedToPay = () => {
    if (!item) {
      Alert.alert(
        "Item unavailable",
        "Please go back and select a menu item again."
      );
      return;
    }

    if (!addr?.text?.trim()) {
      Alert.alert(
        "Delivery address required",
        "Please add your delivery address first."
      );
      setEdit(true);
      return;
    }

    if (!addr?.zone) {
      Alert.alert(
        "Delivery zone required",
        "Please choose your delivery zone first."
      );
      setEdit(true);
      return;
    }

    setPending({
      type: "single",
      item,
      address: addr,
      amount: total,
    });

    navigation.navigate("Pay");
  };

  return (
    <View style={[s.screen, { paddingTop: top > 0 ? 0 : 0 }]}>
      <Header title="Delivery address" onBack={navigation.goBack} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={s.content}
      >
        {/* Checkout progress */}
        <FadeIn style={s.intro}>
          <Text style={s.eyebrow}>ALMOST THERE</Text>
          <Text style={s.heading}>Where should we deliver?</Text>
          <Text style={s.subtitle}>
            Confirm your address so your fresh tiffin reaches the right place.
          </Text>

          <View style={s.steps}>
            <Step number="1" label="Address" active />
            <View style={s.stepLine} />
            <Step number="2" label="Payment" />
            <View style={s.stepLine} />
            <Step number="3" label="Done" />
          </View>
        </FadeIn>

        {/* Address card */}
        <FadeIn style={s.card}>
          <View style={s.cardHeader}>
            <View style={s.addressIcon}>
              <Text style={s.addressEmoji}>⌖</Text>
            </View>

            <View style={s.cardHeaderText}>
              <Text style={s.cardTitle}>Delivery location</Text>
              <Text style={s.cardSubtitle}>
                Your tiffin will be delivered here
              </Text>
            </View>

            {!edit && (
              <Pressable
                accessibilityRole="button"
                onPress={() => setEdit(true)}
                style={s.editButton}
              >
                <Text style={s.editText}>Edit</Text>
              </Pressable>
            )}
          </View>

          {edit ? (
            <>
              <Text style={s.inputLabel}>Complete address</Text>
              <Field
                icon="location-outline"
                multiline
                placeholder="House no., street, landmark..."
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
            </>
          ) : (
            <>
              <Text style={s.addressText}>
                {addr?.text?.trim() || "No delivery address added yet"}
              </Text>

              <View style={s.zoneBadge}>
                <Text style={s.zoneBadgeText}>
                  {zone?.name || "Select delivery zone"}
                </Text>
              </View>

              <Text style={s.addressHint}>
                {addr?.text?.trim()
                  ? "Please make sure your address is correct."
                  : "Tap Edit to add your delivery address."}
              </Text>
            </>
          )}
        </FadeIn>

        {/* Order summary */}
        <FadeIn delay={100} style={s.card}>
          <Text style={s.cardTitle}>Order summary</Text>
          <Text style={s.cardSubtitle}>
            Review your order before payment
          </Text>

          <View style={s.itemRow}>
            <View style={s.foodIcon}>
              <Text style={s.foodEmoji}>🍱</Text>
            </View>

            <View style={s.itemInfo}>
              <Text style={s.itemName}>
                {item?.name || "No item selected"}
              </Text>
              <Text style={s.itemCaption}>Freshly prepared meal</Text>
            </View>

            <Text style={s.itemPrice}>₹{itemPrice}</Text>
          </View>

          <View style={s.divider} />

          <Row k="Item total" v={`₹${itemPrice}`} />
          <Row k="Delivery charge" v={`₹${deliveryFee}`} />

          <View style={s.deliveryNote}>
            <Text style={s.deliveryNoteIcon}>✓</Text>
            <Text style={s.deliveryNoteText}>
              Delivery fee is calculated from your selected zone.
            </Text>
          </View>

          <View style={s.divider} />

          <View style={s.totalRow}>
            <View>
              <Text style={s.totalLabel}>Total payable</Text>
              <Text style={s.totalCaption}>Including delivery charge</Text>
            </View>

            <Text style={s.totalPrice}>₹{total}</Text>
          </View>
        </FadeIn>

        {/* Checkout */}
        <FadeIn delay={150} style={s.checkout}>
          <View style={s.secureRow}>
            <Text style={s.secureIcon}>🔒</Text>
            <Text style={s.secureText}>
              Review your details before continuing to payment.
            </Text>
          </View>

          <Btn
            title={`Proceed to pay ₹${total}`}
            onPress={proceedToPay}
          />

          <Pressable
            accessibilityRole="button"
            onPress={navigation.goBack}
            style={s.backButton}
          >
            <Text style={s.backText}>Go back to menu</Text>
          </Pressable>
        </FadeIn>
      </ScrollView>
    </View>
  );
}

function Step({ number, label, active }) {
  return (
    <View style={s.step}>
      <View style={[s.stepCircle, active && s.stepCircleActive]}>
        <Text
          style={[s.stepNumber, active && s.stepNumberActive]}
        >
          {number}
        </Text>
      </View>
      <Text style={[s.stepLabel, active && s.stepLabelActive]}>
        {label}
      </Text>
    </View>
  );
}
