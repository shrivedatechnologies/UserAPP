import React from "react";
import { Text } from "react-native";
import { C } from "../theme/colors";
import { st } from "../theme/styles";
import { Press } from "./Press";

export const Btn = ({ title, onPress, kind = "solid", disabled, style }) => (
  <Press
    onPress={onPress}
    disabled={disabled}
    style={[
      st.btn,
      kind === "solid" && { backgroundColor: C.green },
      kind === "gold" && { backgroundColor: C.gold },
      kind === "ghost" && { backgroundColor: C.mint },
      style,
    ]}
  >
    <Text style={[st.btnT, kind !== "solid" && { color: C.green }]}>
      {title}
    </Text>
  </Press>
);
