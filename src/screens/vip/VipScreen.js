import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  Alert,
  Pressable,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { MONTHLY_BASE } from "../../constants/data";
import { vipStatus } from "../../utils/helpers";
import { useApp } from "../../context/AppContext";

import { Btn } from "../../components/Btn";
import { Field } from "../../components/Field";
import { FadeIn } from "../../components/FadeIn";
import { Row } from "../../components/Row";
import { VipCard } from "../../components/VipCard";

import { s } from "./VipScreen.styles";

const TOTAL_TIFFINS = 30;

export default function VipScreen({ navigation }) {
  const { vip, save, cardUnlocked, setCardUnlocked } = useApp();

  const [pw, setPw] = useState("");
  const [ask, setAsk] = useState(false);
  const { top } = useSafeAreaInsets();

  const hasCard = Boolean(vip && vip.status === "active");

  const remaining = Math.max(
    0,
    Math.min(TOTAL_TIFFINS, Number(vip?.tiffinsLeft ?? 0))
  );

  const status = vip ? vipStatus(vip) : null;

  const needsRenewal = Boolean(
    vip && (!hasCard || status?.key !== "active")
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        setCardUnlocked(false);
        setAsk(false);
        setPw("");
      };
    }, [setCardUnlocked])
  );

  const openMembership = () => {
    navigation.navigate("VipKyc");
  };

  const lockCard = () => {
    setCardUnlocked(false);
    setAsk(false);
    setPw("");
  };

  const handleCardPress = () => {
    if (!hasCard) {
      openMembership();
      return;
    }

    if (cardUnlocked) {
      lockCard();
    } else {
      setAsk(true);
    }
  };

  const tryUnlock = () => {
    if (!pw.trim()) {
      Alert.alert(
        "Password required",
        "Enter your VIP card password."
      );
      return;
    }

    if (pw === vip?.password) {
      setCardUnlocked(true);
      setAsk(false);
      setPw("");
    } else {
      Alert.alert(
        "Incorrect password",
        "That password doesn't match your VIP card. Please try again."
      );
    }
  };

  const forgotPassword = () => {
    Alert.alert(
      "Password reset",
      "Password reset email is not connected yet. Please contact support to reset your VIP card password."
    );
  };

  const markDelivered = () => {
    if (remaining <= 0) {
      Alert.alert(
        "Plan completed",
        "You have used all 30 tiffins in this plan."
      );
      return;
    }

    Alert.alert(
      "Confirm delivery",
      "Mark one tiffin as delivered? This demo action reduces your remaining tiffins.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Confirm",
          onPress: () => {
            save({
              vip: {
                ...vip,
                tiffinsLeft: Math.max(
                  0,
                  Number(vip?.tiffinsLeft ?? 0) - 1
                ),
              },
            });
          },
        },
      ]
    );
  };

  const progress = (remaining / TOTAL_TIFFINS) * 100;

  return (
    <View style={[s.screen, { paddingTop: top + 8 }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={s.content}
      >
        {/* Header */}
        <View style={s.header}>
          <View style={{ flex: 1 }}>
            <Text style={s.eyebrow}>
              DABBA DAILY MEMBERSHIP
            </Text>

            <Text style={s.heading}>
              VIP Membership
            </Text>

            <Text style={s.subtitle}>
              Your daily meals, made simpler.
            </Text>
          </View>

          <View style={s.headerIcon}>
            <Text style={s.headerEmoji}>✦</Text>
          </View>
        </View>

        {/* Premium membership card */}
        <FadeIn>
          <View style={s.cardWrap}>
            <VipCard
              vip={hasCard ? vip : null}
              locked={!hasCard || !cardUnlocked}
              onUnlock={handleCardPress}
            />
          </View>
        </FadeIn>

        {/* New membership */}
        {!hasCard && (
          <FadeIn delay={100} style={s.panel}>
            <View style={s.panelTop}>
              <View style={s.smallIcon}>
                <Text style={s.smallIconText}>🍱</Text>
              </View>

              <View style={s.panelHeadingWrap}>
                <Text style={s.panelTitle}>
                  Your everyday meal plan
                </Text>

                <Text style={s.panelSubtitle}>
                  30 tiffins. One simple monthly plan.
                </Text>
              </View>
            </View>

            <View style={s.priceRow}>
              <View>
                <Text style={s.priceLabel}>
                  Starting from
                </Text>

                <View style={s.priceLine}>
                  <Text style={s.price}>
                    ₹{MONTHLY_BASE}
                  </Text>

                  <Text style={s.perMonth}>
                    {" "} / month
                  </Text>
                </View>
              </View>

              <View style={s.mealBadge}>
                <Text style={s.mealBadgeText}>
                  30 MEALS
                </Text>
              </View>
            </View>

            <Text style={s.description}>
              The base plan plus your zone's delivery
              charge. Complete verification, choose your
              daily delivery slot, and get your membership
              card.
            </Text>

            <View style={s.featureList}>
              <Feature text="30 tiffins per monthly plan" />
              <Feature text="Choose a daily delivery slot" />
              <Feature text="Membership card after verification" />
            </View>

            <Btn
              title="Get VIP Membership"
              onPress={openMembership}
              style={s.primaryButton}
            />

            <Text style={s.helperText}>
              Aadhaar and selfie verification are handled
              in the membership flow.
            </Text>
          </FadeIn>
        )}

        {/* Password unlock */}
        {hasCard && ask && !cardUnlocked && (
          <FadeIn style={s.panel}>
            <Text style={s.sectionEyebrow}>
              PRIVATE MEMBERSHIP
            </Text>

            <Text style={s.panelTitle}>
              Unlock your VIP card
            </Text>

            <Text style={s.description}>
              Enter your card password to view your
              membership details.
            </Text>

            <Field
              icon="key-outline"
              placeholder="Enter card password"
              secureTextEntry
              value={pw}
              onChangeText={setPw}
              autoFocus
            />

            <Btn
              title="Unlock card"
              onPress={tryUnlock}
              style={s.primaryButton}
            />

            <Pressable
              onPress={forgotPassword}
              accessibilityRole="button"
              style={s.forgotButton}
            >
              <Text style={s.link}>
                Forgot card password?
              </Text>
            </Pressable>
          </FadeIn>
        )}

        {/* Unlocked membership dashboard */}
        {hasCard && cardUnlocked && (
          <>
            <FadeIn style={s.panel}>
              <View style={s.statusHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={s.sectionEyebrow}>
                    MEMBERSHIP DETAILS
                  </Text>

                  <Text style={s.panelTitle}>
                    Your monthly benefits
                  </Text>
                </View>

                <View style={s.activeBadge}>
                  <View style={s.activeDot} />
                  <Text style={s.activeText}>
                    Unlocked
                  </Text>
                </View>
              </View>

              {/* Tiffin progress */}
              <View style={s.progressCard}>
                <View style={s.progressHeading}>
                  <Text style={s.progressTitle}>
                    Tiffins remaining
                  </Text>

                  <Text style={s.progressCount}>
                    {remaining}/{TOTAL_TIFFINS}
                  </Text>
                </View>

                <View style={s.progressTrack}>
                  <View
                    style={[
                      s.progressFill,
                      { width: `${progress}%` },
                    ]}
                  />
                </View>

                <Text style={s.progressHint}>
                  {remaining === 0
                    ? "All tiffins have been used."
                    : `${remaining} tiffin${remaining === 1 ? "" : "s"
                    } left in your plan.`}
                </Text>
              </View>

              <Text style={s.detailsHeading}>
                Delivery information
              </Text>

              <View style={s.details}>
                <Row
                  k="Delivery slot"
                  v={vip.slot || "Not selected"}
                />

                <Row
                  k="Delivery zone"
                  v={
                    vip.zone
                      ? `Zone ${vip.zone}`
                      : "Not selected"
                  }
                />

                <Row
                  k="Plan valid till"
                  v={
                    vip.expiresAt
                      ? new Date(
                        vip.expiresAt
                      ).toLocaleDateString()
                      : "Not available"
                  }
                />
              </View>

              <Btn
                kind="ghost"
                title={
                  remaining > 0
                    ? "Mark today's tiffin delivered (demo)"
                    : "All tiffins used"
                }
                onPress={markDelivered}
                style={s.secondaryButton}
              />

              <Text style={s.helperText}>
                Demo only: this action changes your
                remaining tiffin count. It does not verify
                an actual delivery.
              </Text>

              {needsRenewal && (
                <Btn
                  kind="gold"
                  title="Renew membership"
                  onPress={openMembership}
                  style={s.renewButton}
                />
              )}
            </FadeIn>

            <Pressable
              onPress={lockCard}
              accessibilityRole="button"
              style={s.lockButton}
            >
              <Text style={s.lockButtonText}>
                🔒  Lock membership card
              </Text>
            </Pressable>
          </>
        )}

        {/* How it works */}
        <FadeIn delay={150} style={s.infoPanel}>
          <Text style={s.infoTitle}>
            How your VIP plan works
          </Text>

          <Text style={s.infoSubtitle}>
            Three simple steps to start enjoying your plan.
          </Text>

          <InfoStep
            number="01"
            title="Verify your details"
            detail="Complete the membership verification flow."
          />

          <InfoStep
            number="02"
            title="Choose your delivery slot"
            detail="Select an available daily meal delivery time."
          />

          <InfoStep
            number="03"
            title="Enjoy your tiffins"
            detail="Keep track of your plan and remaining meals."
            last
          />
        </FadeIn>

        <Text style={s.footer}>
          Need help with your membership? Contact Dabba
          Daily support.
        </Text>
      </ScrollView>
    </View>
  );
}

function Feature({ text }) {
  return (
    <View style={s.featureRow}>
      <View style={s.checkCircle}>
        <Text style={s.checkMark}>✓</Text>
      </View>

      <Text style={s.featureText}>{text}</Text>
    </View>
  );
}

function InfoStep({ number, title, detail, last }) {
  return (
    <View style={s.stepRow}>
      <View style={s.stepNumber}>
        <Text style={s.stepNumberText}>{number}</Text>
      </View>

      <View
        style={[
          s.stepContent,
          !last && s.stepBorder,
        ]}
      >
        <Text style={s.stepTitle}>{title}</Text>
        <Text style={s.stepDetail}>{detail}</Text>
      </View>
    </View>
  );
}