import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../../theme/colors';
import { st } from '../../theme/styles';
import { useApp } from '../../context/AppContext';
import { Btn } from '../../components/Btn';
import { Field } from '../../components/Field';
import { FadeIn } from '../../components/FadeIn';
import { ZonePicker } from '../../components/ZonePicker';

export default function ProfileScreen() {
  const { user, users, save } = useApp();
  const [p, setP] = useState({ name: user.name, phone: user.phone, email: user.email, gender: user.gender, text: user.address.text, zone: user.address.zone });
  const set = (k) => (v) => setP((x) => ({ ...x, [k]: v }));
  const { top } = useSafeAreaInsets();
  const saveIt = () => {
    const u = { ...user, name: p.name, phone: p.phone, email: p.email, gender: p.gender, address: { text: p.text, zone: p.zone } };
    save({ user: u, users: users.map((x) => (x.email === user.email ? u : x)) });
    Alert.alert('Saved', 'Your profile is up to date.');
  };
  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, paddingTop: top + 16 }} keyboardShouldPersistTaps="handled">
      <View style={{ alignItems: 'center', marginBottom: 16 }}>
        <View style={st.avatar}><Text style={{ fontSize: 34, color: '#fff', fontWeight: '800' }}>{(p.name || p.email)[0].toUpperCase()}</Text></View>
      </View>
      <FadeIn style={st.box}>
        <Text style={st.label}>Name</Text><Field value={p.name} onChangeText={set('name')} placeholder="Your name" />
        <Text style={st.label}>Mobile number</Text><Field value={p.phone} onChangeText={set('phone')} keyboardType="number-pad" maxLength={10} />
        <Text style={st.label}>Email ID</Text><Field value={p.email} onChangeText={set('email')} autoCapitalize="none" />
        <Text style={st.label}>Gender</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 10 }}>
          {['Male', 'Female', 'Other'].map((g) => (
            <Pressable key={g} onPress={() => set('gender')(g)} style={[st.slot, p.gender === g && { backgroundColor: C.green }]}>
              <Text style={{ color: p.gender === g ? '#fff' : C.ink, fontWeight: '600' }}>{g}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={st.label}>Saved address</Text><Field multiline value={p.text} onChangeText={set('text')} />
        <ZonePicker value={p.zone} onChange={set('zone')} />
        <Btn title="Save changes" onPress={saveIt} />
        <Btn kind="ghost" title="Log out" onPress={() => save({ user: null })} style={{ marginTop: 8 }} />
      </FadeIn>
    </ScrollView>
  );
}
