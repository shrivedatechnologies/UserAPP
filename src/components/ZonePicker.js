import React from "react";
import { Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { C } from "../theme/colors";
import { st } from "../theme/styles";
import { ZONES } from "../constants/data";

export function ZonePicker({ value, onChange }) {
  return ZONES.map((z) => (
    <Pressable
      key={z.id}
      onPress={() => onChange(z.id)}
      style={[st.zone, value === z.id && st.zoneOn]}
    >
      <Ionicons
        name={value === z.id ? "radio-button-on" : "radio-button-off"}
        size={20}
        color={value === z.id ? C.green : C.mute}
      />
      <Text
        style={{ flex: 1, marginLeft: 10, color: C.ink, fontWeight: "600" }}
      >
        {z.name}
      </Text>
      <Text style={{ color: C.green, fontWeight: "800" }}>₹{z.fee}</Text>
    </Pressable>
  ));
}
