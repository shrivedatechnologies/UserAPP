import React, { useState, useRef } from 'react';
import { View, Text, Animated, Easing, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../theme/colors';
import { rnd } from '../../utils/helpers';
import { useApp } from '../../context/AppContext';
import { Btn } from '../../components/Btn';
import { Header } from '../../components/Header';

export default function PayScreen({ navigation }) {
  const { pending, setPending, save } = useApp();
  const [state, setState] = useState('idle'); // idle | processing | done
  const spin = useRef(new Animated.Value(0)).current;
  const pop = useRef(new Animated.Value(0)).current;

  const pay = async () => {
    setState('processing');
    Animated.loop(Animated.timing(spin, { toValue: 1, duration: 900, easing: Easing.linear, useNativeDriver: true })).start();
    // TODO: call your backend → create order → open gateway → verify signature server-side.
    const verified = await new Promise((r) => setTimeout(() => r(true), 1800));
    if (!verified) { setState('idle'); return Alert.alert('Payment failed', 'No money was deducted. Please try again.'); }
    setState('done');
    Animated.spring(pop, { toValue: 1, useNativeDriver: true, bounciness: 16 }).start();
    setTimeout(() => {
      if (pending.type === 'single') {
        save({ activeOrder: { id: rnd(6), item: pending.item, address: pending.address, total: pending.amount, code: rnd(4), placedAt: Date.now() } });
      } else {
        save({ vip: { ...pending.vip, status: 'active' } });
        navigation.replace('SetCardPassword');
      }
      if (pending.type === 'single') setPending(null);
    }, 1300);
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <Header title="Payment" onBack={state === 'idle' ? navigation.goBack : undefined} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        {state === 'idle' && (<>
          <Text style={{ color: C.mute }}>Amount payable</Text>
          <Text style={{ fontSize: 48, fontWeight: '900', color: C.green, marginVertical: 8 }}>₹{pending.amount}</Text>
          <Text style={{ color: C.mute, marginBottom: 28 }}>UPI · Cards · Netbanking</Text>
          <Btn title="Pay securely" onPress={pay} style={{ width: 260 }} />
        </>)}
        {state === 'processing' && (<>
          <Animated.View style={{ transform: [{ rotate: spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }}>
            <Ionicons name="sync" size={56} color={C.green2} />
          </Animated.View>
          <Text style={{ marginTop: 16, color: C.ink, fontWeight: '700' }}>Verifying your payment…</Text>
        </>)}
        {state === 'done' && (
          <Animated.View style={{ alignItems: 'center', transform: [{ scale: pop }] }}>
            <Ionicons name="checkmark-circle" size={96} color="#2FBF8A" />
            <Text style={{ fontSize: 22, fontWeight: '800', color: C.ink }}>Payment successful</Text>
          </Animated.View>
        )}
      </View>
    </View>
  );
}
