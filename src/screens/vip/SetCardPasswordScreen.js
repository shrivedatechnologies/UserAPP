import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { C } from '../../theme/colors';
import { st } from '../../theme/styles';
import { useApp } from '../../context/AppContext';
import { Btn } from '../../components/Btn';
import { Field } from '../../components/Field';
import { Header } from '../../components/Header';

export default function SetCardPasswordScreen() {
  const { save, vip, setPending, setCardUnlocked } = useApp();
  const [a, setA] = useState(''); const [b, setB] = useState('');
  const doneIt = () => {
    if (a.length < 4) return Alert.alert('Too short', 'Use at least 4 characters.');
    if (a !== b) return Alert.alert('Does not match', 'Both passwords must be the same.');
    save({ vip: { ...vip, password: a } }); setPending(null); setCardUnlocked(true);
  };
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <Header title="Protect your card" />
      <View style={{ padding: 16 }}>
        <View style={st.box}>
          <Text style={{ color: C.mute, marginBottom: 10 }}>You'll need this password every time you open your VIP card.</Text>
          <Field icon="key-outline" placeholder="Card password" secureTextEntry value={a} onChangeText={setA} />
          <Field icon="key-outline" placeholder="Confirm card password" secureTextEntry value={b} onChangeText={setB} />
          <Btn title="Save password" onPress={doneIt} />
        </View>
      </View>
    </View>
  );
}
