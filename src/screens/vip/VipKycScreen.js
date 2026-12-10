import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, Alert, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../theme/colors';
import { st } from '../../theme/styles';
import { MONTHLY_BASE, SLOTS } from '../../constants/data';
import { DAY, rnd, zoneOf } from '../../utils/helpers';
import { useApp } from '../../context/AppContext';
import { Press } from '../../components/Press';
import { Btn } from '../../components/Btn';
import { Field } from '../../components/Field';
import { Header } from '../../components/Header';
import { FadeIn } from '../../components/FadeIn';
import { ZonePicker } from '../../components/ZonePicker';
import { Row } from '../../components/Row';

export default function VipKycScreen({ navigation }) {
  const { user, setPending } = useApp();
  const [aadhaar, setAadhaar] = useState('');
  const [selfie, setSelfie] = useState(null);
  const [slot, setSlot] = useState(SLOTS[2]);
  const [addr, setAddr] = useState(user.address);
  const [edit, setEdit] = useState(false);
  const zone = zoneOf(addr);
  const total = MONTHLY_BASE + zone.fee;

  const snap = async () => {
    const p = await ImagePicker.requestCameraPermissionsAsync();
    if (!p.granted) return Alert.alert('Camera needed', 'Allow camera access to take your selfie.');
    const r = await ImagePicker.launchCameraAsync({ cameraType: 'front', quality: 0.5, allowsEditing: true, aspect: [1, 1] });
    if (!r.canceled) setSelfie(r.assets[0].uri);
  };
  const go = () => {
    if (!/^\d{12}$/.test(aadhaar)) return Alert.alert('Aadhaar number', 'Enter all 12 digits.');
    if (!selfie) return Alert.alert('Selfie missing', 'Take a selfie to verify your identity.');
    setPending({ type: 'vip', amount: total, vip: {
      number: rnd(16), expiresAt: Date.now() + 30 * DAY, tiffinsLeft: 30, slot, zone: zone.id, address: addr,
      aadhaarLast4: aadhaar.slice(-4), selfie, password: null } });
    navigation.navigate('Pay');
  };
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <Header title="Unlock your card" onBack={navigation.goBack} />
      <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
        <FadeIn style={st.box}>
          <Text style={st.label}>Aadhaar number</Text>
          <Field icon="id-card-outline" placeholder="12-digit Aadhaar" keyboardType="number-pad" maxLength={12} value={aadhaar} onChangeText={setAadhaar} />
          <Text style={st.label}>Selfie</Text>
          <Press onPress={snap} style={st.selfie}>
            {selfie ? <Image source={{ uri: selfie }} style={{ width: '100%', height: '100%', borderRadius: 50 }} /> : <Ionicons name="camera" size={32} color={C.green2} />}
          </Press>
        </FadeIn>
        <FadeIn delay={80} style={st.box}>
          <Text style={st.label}>Delivery time slot</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {SLOTS.map((s) => (
              <Pressable key={s} onPress={() => setSlot(s)} style={[st.slot, slot === s && { backgroundColor: C.green }]}>
                <Text style={{ color: slot === s ? '#fff' : C.ink, fontWeight: '600' }}>{s}</Text>
              </Pressable>
            ))}
          </View>
        </FadeIn>
        <FadeIn delay={160} style={st.box}>
          <Text style={st.label}>Delivery address</Text>
          {edit ? (<><Field multiline value={addr.text} onChangeText={(t) => setAddr({ ...addr, text: t })} /><ZonePicker value={addr.zone} onChange={(z) => setAddr({ ...addr, zone: z })} /><Btn kind="ghost" title="Done" onPress={() => setEdit(false)} /></>)
            : (<><Text style={{ color: C.ink, lineHeight: 22 }}>{addr.text}</Text><Text style={st.link} onPress={() => setEdit(true)}>Update address</Text></>)}
        </FadeIn>
        <View style={st.box}>
          <Row k="Monthly base plan" v={`₹${MONTHLY_BASE}`} />
          <Row k={`Delivery (${zone.name.split(' · ')[0]})`} v={`₹${zone.fee}`} />
          <View style={st.hr} /><Row k="Total" v={`₹${total}`} bold />
        </View>
        <Btn title={`Pay ₹${total} & activate`} onPress={go} />
      </ScrollView>
    </View>
  );
}
