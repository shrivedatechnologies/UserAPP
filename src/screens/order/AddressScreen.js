import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { C } from '../../theme/colors';
import { st } from '../../theme/styles';
import { zoneOf } from '../../utils/helpers';
import { useApp } from '../../context/AppContext';
import { Btn } from '../../components/Btn';
import { Field } from '../../components/Field';
import { Header } from '../../components/Header';
import { FadeIn } from '../../components/FadeIn';
import { ZonePicker } from '../../components/ZonePicker';
import { Row } from '../../components/Row';

export default function AddressScreen({ navigation, route }) {
  const { user, save, setPending } = useApp();
  const { item } = route.params;
  const [edit, setEdit] = useState(false);
  const [addr, setAddr] = useState(user.address);
  const zone = zoneOf(addr);
  const total = item.price + zone.fee;
  const persist = () => { const u = { ...user, address: addr }; save({ user: u }); setEdit(false); };
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <Header title="Confirm address" onBack={navigation.goBack} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <FadeIn style={st.box}>
          <Text style={st.label}>Delivering to</Text>
          {edit ? (<>
            <Field multiline value={addr.text} onChangeText={(t) => setAddr({ ...addr, text: t })} />
            <ZonePicker value={addr.zone} onChange={(z) => setAddr({ ...addr, zone: z })} />
            <Btn title="Save address" onPress={persist} />
          </>) : (<>
            <Text style={{ fontSize: 16, color: C.ink, lineHeight: 23 }}>{addr.text}</Text>
            <Text style={{ color: C.mute, marginTop: 4 }}>{zone.name}</Text>
            <Text style={st.link} onPress={() => setEdit(true)}>Update address</Text>
          </>)}
        </FadeIn>
        <FadeIn delay={100} style={st.box}>
          <Row k={item.name} v={`₹${item.price}`} />
          <Row k="Delivery charge" v={`₹${zone.fee}`} />
          <View style={st.hr} />
          <Row k="Total to pay" v={`₹${total}`} bold />
        </FadeIn>
        <Btn title={`Proceed to pay ₹${total}`} onPress={() => { setPending({ type: 'single', item, address: addr, amount: total }); navigation.navigate('Pay'); }} />
      </ScrollView>
    </View>
  );
}
