
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { MENU } from "../../constants/data";
import { useApp } from "../../context/AppContext";
import { USE_API } from "../../config/env";
import { useNearestMess } from "../../hooks/useNearestMess";
import { homeStyles as s } from "./HomeScreen.styles";

export default function HomeScreen({ navigation }) {
  const { user } = useApp();
  const nearest = useNearestMess();
  const insets = useSafeAreaInsets();

  const [query, setQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState([]);

  const dishes = MENU.filter((item) =>
    `${item.name} ${item.desc} ${item.tag}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  const toggleItem = (item) => {
    setSelectedItems((prev) => {
      const exists = prev.some(
        (selected) => selected.id === item.id
      );

      if (exists) {
        return prev.filter(
          (selected) => selected.id !== item.id
        );
      }

      return [...prev, item];
    });
  };

  const address = user?.address?.text || "Add delivery address";

  const orderSingle = () => {
    if (selectedItems.length === 0) {
      return;
    }

    navigation.navigate("Address", {
      items: selectedItems,
    });
  };

  const exporeMenu = () => {
    navigation.navigate("Menu")
  }


  const renderDish = ({ item }) => {
    const isSelected = selectedItems.some((selected) => selected.id === item.id);

    return (
      <Pressable
        onPress={() => toggleItem(item)}
        accessibilityRole="button"
        accessibilityLabel={`Select ${item.name}`}
        style={[
          s.dishCard,
          isSelected && s.dishSelected,
        ]}
      >
        <View style={s.dishImage}>
          <Image
            source={item.image}
            style={s.dishPhoto}
            resizeMode="cover"
          />

          {isSelected && (
            <View style={s.selectedBadge}>
              <Ionicons
                name="checkmark"
                size={13}
                color="#FFFFFF"
              />
            </View>
          )}
        </View>

        <View style={s.dishDetails}>
          <Text style={s.dishName} numberOfLines={1}>
            {item.name}
          </Text>

          <Text style={s.dishDescription} numberOfLines={2}>
            {item.desc}
          </Text>

          <View style={s.dishFooter}>
            <Text style={s.dishPrice}>₹{item.price}</Text>


            <Pressable
              onPress={() => toggleItem(item)}
              accessibilityRole="button"
              accessibilityLabel={`Add ${item.name}`}
              style={s.addButton}
            >
              <Ionicons
                name={
                  selectedItems.some(
                    (selected) => selected.id === item.id
                  )
                    ? "checkmark"
                    : "add"
                }
                size={21}
                color="#FFFFFF"
              />
            </Pressable>

          </View>

          {/* {!!item.tag && (
            <View style={s.dishTag}>
              <Text style={s.dishTagText}>{item.tag}</Text>
            </View>
          )} */}
        </View>
      </Pressable>
    );
  };

  return (
    <View style={s.screen}>
      {/* Header */}
      <LinearGradient
        colors={["#174A32", "#247346"]}
        style={[
          s.header,
          { paddingTop: insets.top + 12 },
        ]}
      >
        <View style={s.headerRow}>
          <View style={s.brandRow}>
            <View style={s.logo}>
              <Text style={s.logoEmoji}>🍱</Text>
            </View>

            <View>
              <Text style={s.brandName}>Lunch Pass</Text>
              <Text style={s.brandTagline}>
                GOOD FOOD, EVERY DAY
              </Text>
            </View>
          </View>

          <Pressable
            style={s.headerIcon}
            onPress={() => navigation.navigate("VIP")}
            accessibilityLabel="Explore monthly plans"
          >
            <Ionicons
              name="calendar-outline"
              size={23}
              color="#FFFFFF"
            />
          </Pressable>
        </View>

        <Pressable
          style={s.location}
          onPress={() => { }}
          accessibilityRole="button"
        >
          <Ionicons
            name="location"
            size={20}
            color="#247346"
          />

          <View style={s.locationText}>
            <Text style={s.locationLabel}>DELIVERING TO</Text>
            <Text style={s.locationAddress} numberOfLines={1}>
              {address}
            </Text>
          </View>

          <Ionicons
            name="chevron-down"
            size={18}
            color="#247346"
          />
        </Pressable>

        {USE_API && (
          <Text style={s.nearestText}>
            {nearest.loading
              ? "Finding your nearest kitchen..."
              : nearest.mess
                ? `🍃 ${nearest.mess.name} · ${(
                  nearest.mess.distance_m / 1000
                ).toFixed(1)} km away`
                : nearest.error || ""}
          </Text>
        )}
      </LinearGradient>

      {/* Scrollable content */}
      <FlatList
        key="two-column-menu"
        data={dishes}
        numColumns={2}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderDish}
        columnWrapperStyle={s.dishRow}
        contentContainerStyle={[
          s.listContent,
          { paddingBottom: 24 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            {/* Hero banner */}
            <LinearGradient
              colors={["#FFF0CF", "#FFE2B0"]}
              style={s.hero}
            >
              <View style={s.heroContent}>
                <View style={s.heroBadge}>
                  <Text style={s.heroBadgeText}>
                    FRESHLY COOKED
                  </Text>
                </View>

                <Text style={s.heroTitle}>
                  Ghar jaisa{"\n"}khana, har din!
                </Text>

                <Text style={s.heroDescription}>
                  Fresh meals, made with love.
                </Text>

                <Pressable
                  onPress={() => {
                    navigation.navigate("Menu");
                  }}
                  style={s.heroButton}
                >
                  <Text style={s.heroButtonText}>
                    Explore menu
                  </Text>
                  <Ionicons
                    name="arrow-forward"
                    size={16}
                    color="#FFFFFF"
                  />
                </Pressable>
              </View>

              <View style={s.heroFood}>
                <Image
                  source={require("../../images/indian-thali.jpg")}
                  style={s.dishPhoto}
                  resizeMode="cover"
                />
              </View>
            </LinearGradient>

            {/* Search */}
            {/* <View style={s.searchBox}>
              <Ionicons
                name="search-outline"
                size={21}
                color="#247346"
              />

              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search your favourite food"
                placeholderTextColor="#969B91"
                style={s.searchInput}
                autoCorrect={false}
                returnKeyType="search"
              />

              {query.length > 0 && (
                <Pressable onPress={() => setQuery("")}>
                  <Ionicons
                    name="close-circle"
                    size={20}
                    color="#89958B"
                  />
                </Pressable>
              )}
            </View> */}

            {/* Section heading */}
            <View style={s.sectionHeader}>
              <View>
                <Text style={s.sectionTitle}>
                  Today's menu
                </Text>
                <Text style={s.sectionSubtitle}>
                  Simple, fresh and delicious
                </Text>
              </View>

              <View style={s.countBadge}>
                <Text style={s.countText}>
                  {dishes.length} dishes
                </Text>
              </View>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={s.empty}>
            <Text style={s.emptyEmoji}>🥗</Text>
            <Text style={s.emptyTitle}>No dishes found</Text>
            <Text style={s.emptyDescription}>
              Try searching for thali, paneer or rice.
            </Text>
          </View>
        }
        ListFooterComponent={
          <View style={s.freshness}>
            <Ionicons
              name="shield-checkmark"
              size={22}
              color="#247346"
            />
            <View style={{ flex: 1 }}>
              <Text style={s.freshnessTitle}>
                Freshness you can trust
              </Text>
              <Text style={s.freshnessSubtitle}>
                Homestyle meals prepared daily
              </Text>
            </View>
          </View>
        }
      />

      {/* Bottom order actions */}
      {selectedItems.length > 0 && (
        <View
          style={[
            s.bottomBar,
            { paddingBottom: Math.max(insets.bottom, 12) },
          ]}
        >
          <Pressable
            onPress={orderSingle}
            style={({ pressed }) => [
              s.orderButton,
              s.singleButton,
              { opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Ionicons
              name="restaurant-outline"
              size={21}
              color="#FFFFFF"
            />

            <View style={{ flex: 1 }}>
              <Text style={s.singleButtonTitle}>
                Single plate
              </Text>
              <Text style={s.singleButtonSubtitle}>
                {selectedItems.length > 0
                  ? `₹${selectedItems.reduce((sum, item) => sum + item.price, 0)} · ${selectedItems.length} items`
                  : "Choose your meal"}
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate("VIP")}
            style={({ pressed }) => [
              s.orderButton,
              s.monthlyButton,
              { opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Ionicons
              name="calendar"
              size={21}
              color="#8D5114"
            />

            <View style={{ flex: 1 }}>
              <Text style={s.monthlyButtonTitle}>
                Monthly plan
              </Text>
              <Text style={s.monthlyButtonSubtitle}>
                Save more daily
              </Text>
            </View>
          </Pressable>
        </View>)}
    </View>
  );
}
