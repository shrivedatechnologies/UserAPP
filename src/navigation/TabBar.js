
import React, { useRef } from "react";
import { View, Pressable, StyleSheet, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { C } from "../theme/colors";
import { st } from "../theme/styles";

export function TabBar({ state, navigation }) {
  const { bottom } = useSafeAreaInsets();

  const items = [
    { n: "Home", i: "home", l: "Home" },
    { n: "Menu", i: "restaurant", l: "Menu" },
    { n: "Orders", i: "receipt", l: "Orders" },
    { n: "VIP", i: "card", l: "VIP Card" },
    { n: "Profile", i: "person-circle", l: "Profile" },
  ];

  return (
    <View
      style={[
        styles.outer,
        { paddingBottom: Math.max(bottom, 8) },
      ]}
    >
      <View style={styles.pill}>
        {items.map((it, idx) => {
          const on = state.index === idx;

          return (
            <TabButton
              key={it.n}
              item={it}
              focused={on}
              onPress={() => navigation.navigate(it.n)}
            />
          );
        })}
      </View>
    </View>
  );
}

function TabButton({ item, focused, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Animated.spring(scale, {
      toValue: 0.88,
      useNativeDriver: true,
      speed: 30,
      bounciness: 4,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 8,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={pressIn}
      onPressOut={pressOut}
      style={styles.tab}
    >
      <Animated.View
        style={[
          styles.iconButton,
          focused && styles.activeIconButton,
          {
            transform: [{ scale }],
          },
        ]}
      >
        <Ionicons
          name={focused ? item.i : `${item.i}-outline`}
          size={23}
          color={focused ? C.green : "#737A76"}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outer: {
    backgroundColor: "transparent",
    paddingHorizontal: 16,
    paddingTop: 8,
  },

  pill: {
    height: 62,
    borderRadius: 52,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 8,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20,
    zIndex: 1000,
  },

  tab: {
    flex: 1,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },

  iconButton: {
    width: 60,
    height: 38,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },

  activeIconButton: {
    backgroundColor: "#f2f5f2ea",
    shadowColor: "#174A32",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
    elevation: 5,
  },
});
