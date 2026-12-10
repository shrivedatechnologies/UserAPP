import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../theme/colors';
import { st } from '../theme/styles';
import { Press } from '../components/Press';

export function TabBar({ state, navigation }) {
  const { bottom } = useSafeAreaInsets();
  
  const items = [{ n: 'Home', i: 'home', l: 'Home' }, { n: 'VIP', i: 'card', l: 'VIP Card' }, { n: 'Profile', i: 'person', l: 'Profile' }];
  const lift = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.spring(lift, { toValue: state.index === 1 ? 1 : 0, useNativeDriver: true }).start(); }, [state.index]);
  return (
    <View style={[st.tabs, { paddingBottom: Math.max(bottom, 10) }]}>
      {items.map((it, idx) => {
        const on = state.index === idx;
        const press = () => navigation.navigate(it.n);
        if (idx === 1) return (
          <View key={it.n} style={{ flex: 1, alignItems: 'center' }}>
            <Press onPress={press} style={[st.center, { backgroundColor: on ? C.gold : C.green }]}>
              <Ionicons name="card" size={28} color={on ? C.green : '#fff'} />
            </Press>
            <Text style={[st.tabL, { marginTop: 4, color: on ? C.green : C.mute }]}>{it.l}</Text>
          </View>
        );
        return (
          <Pressable key={it.n} onPress={press} style={{ flex: 1, alignItems: 'center', paddingTop: 10 }}>
            <Ionicons name={on ? it.i : `${it.i}-outline`} size={24} color={on ? C.green : C.mute} />
            <Text style={[st.tabL, { color: on ? C.green : C.mute }]}>{it.l}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
