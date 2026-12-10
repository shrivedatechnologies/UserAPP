import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../theme/colors';
import { st } from '../theme/styles';

export const Header = ({ title, onBack, right }) => {
  const { top } = useSafeAreaInsets();
  return (
    <View style={[st.header, { paddingTop: top + 8 }]}>
      {onBack ? <Pressable onPress={onBack} hitSlop={12}><Ionicons name="chevron-back" size={26} color={C.ink} /></Pressable> : <View style={{ width: 26 }} />}
      <Text style={st.hTitle}>{title}</Text>{right || <View style={{ width: 26 }} />}
    </View>
  );
};
