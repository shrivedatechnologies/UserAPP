
import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { C } from "../theme/colors";
import { st } from "../theme/styles";

export function TabBar({ state, navigation }) {
  const { bottom } = useSafeAreaInsets();

  const items = [
    { n: "Home", i: "home", l: "Home" },
    { n: "Menu", i: "list", l: "Menu" },
    { n: "Orders", i: "cart", l: "Orders" },
    { n: "VIP", i: "card", l: "VIP Card" },
    { n: "Profile", i: "person", l: "Profile" },
  ];

  return (
    <View
      style={[
        st.tabs,
        { paddingBottom: Math.max(bottom, 10) },
      ]}
    >
      {items.map((it, idx) => {
        const on = state.index === idx;

        return (
          <Pressable
            key={it.n}
            onPress={() => navigation.navigate(it.n)}
            style={{
              flex: 1,
              alignItems: "center",
              paddingTop: 10,
            }}
          >
            <Ionicons
              name={on ? it.i : `${it.i}-outline`}
              size={24}
              color={on ? C.green : C.mute}
            />

            <Text
              style={[
                st.tabL,
                { color: on ? C.green : C.mute },
              ]}
            >
              {it.l}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
