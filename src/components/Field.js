import React, { useState } from 'react';
import { View, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme/colors';
import { st } from '../theme/styles';

export function Field({ icon, style, ...p }) {
  const [f, setF] = useState(false);
  return (
    <View style={[st.field, f && { borderColor: C.green2, backgroundColor: C.white }, style]}>
      {icon && <Ionicons name={icon} size={18} color={f ? C.green2 : C.mute} />}
      <TextInput placeholderTextColor="#9AA8A1" style={st.input} onFocus={() => setF(true)} onBlur={() => setF(false)} {...p} />
    </View>
  );
}
