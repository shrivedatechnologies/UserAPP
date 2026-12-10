import React from 'react';
import { View, Text } from 'react-native';
import { C } from '../theme/colors';

export const Row = ({ k, v, bold }) => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 }}>
    <Text style={{ color: bold ? C.ink : C.mute, fontWeight: bold ? '800' : '500', fontSize: bold ? 17 : 15 }}>{k}</Text>
    <Text style={{ color: C.ink, fontWeight: bold ? '800' : '600', fontSize: bold ? 17 : 15 }}>{v}</Text>
  </View>
);
