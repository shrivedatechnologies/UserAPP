import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../../theme/colors';
import { st } from '../../theme/styles';
import { MONTHLY_BASE } from '../../constants/data';
import { vipStatus } from '../../utils/helpers';
import { useApp } from '../../context/AppContext';
import { Btn } from '../../components/Btn';
import { Field } from '../../components/Field';
import { FadeIn } from '../../components/FadeIn';
import { Row } from '../../components/Row';
import { VipCard } from '../../components/VipCard';

export default function VipScreen({ navigation }) {
  const { vip, save, cardUnlocked, setCardUnlocked } = useApp();
  const [pw, setPw] = useState('');
  const [ask, setAsk] = useState(false);
  const { top } = useSafeAreaInsets();

  useFocusEffect(useCallback(() => () => { setCardUnlocked(false); setAsk(false); setPw(''); }, [])); // re-lock when leaving

  const tryUnlock = () => {
    if (pw === vip.password) { setCardUnlocked(true); setAsk(false); setPw(''); }
    else Alert.alert('Wrong password', 'That card password is incorrect.');
  };
  const forgot = () => Alert.alert('Reset email sent', 'We emailed you a link to reset your card password.');
  const hasCard = vip && vip.status === 'active';

  return (
    <View style={{ flex: 1, backgroundColor: C.bg, paddingTop: top + 12 }}>
      <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
        <Text style={st.h1}>Monthly plan</Text>
        <FadeIn><VipCard vip={hasCard ? vip : null} locked={!hasCard || !cardUnlocked}
          onUnlock={() => (hasCard ? setAsk(true) : navigation.navigate('VipKyc'))} /></FadeIn>

        {!hasCard && (
          <FadeIn delay={150} style={st.box}>
            <Text style={{ fontWeight: '800', fontSize: 16, color: C.ink }}>30 tiffins, one simple payment</Text>
            <Text style={{ color: C.mute, marginTop: 6, lineHeight: 21 }}>₹{MONTHLY_BASE} base plan + your zone's delivery charge. Verify once with Aadhaar and a selfie, pick a daily slot, and your card is ready.</Text>
          </FadeIn>
        )}
        {hasCard && ask && !cardUnlocked && (
          <FadeIn style={st.box}>
            <Field icon="key-outline" placeholder="Card password" secureTextEntry value={pw} onChangeText={setPw} autoFocus />
            <Btn title="Unlock card" onPress={tryUnlock} />
            <Text style={st.link} onPress={forgot}>Forgot card password?</Text>
          </FadeIn>
        )}
        {hasCard && cardUnlocked && (
          <FadeIn style={st.box}>
            <Row k="Delivery slot" v={vip.slot} />
            <Row k="Zone" v={`Zone ${vip.zone}`} />
            <Row k="Plan valid till" v={new Date(vip.expiresAt).toDateString()} />
            <Btn kind="ghost" title="Mark today's tiffin delivered (demo)" onPress={() => save({ vip: { ...vip, tiffinsLeft: Math.max(0, vip.tiffinsLeft - 1) } })} style={{ marginTop: 10 }} />
            {vipStatus(vip).key !== 'active' && <Btn kind="gold" title="Renew plan" onPress={() => navigation.navigate('VipKyc')} style={{ marginTop: 8 }} />}
          </FadeIn>
        )}
      </ScrollView>
    </View>
  );
}
