import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../../theme/colors';
import { st } from '../../theme/styles';
import { MENU } from '../../constants/data';
import { useApp } from '../../context/AppContext';
import { USE_API } from '../../config/env';
import { useNearestMess } from '../../hooks/useNearestMess';
import { Press } from '../../components/Press';
import { Btn } from '../../components/Btn';
import { FadeIn } from '../../components/FadeIn';

export default function HomeScreen({ navigation }) {
  const { user } = useApp();
  const nearest = useNearestMess();
  const [q, setQ] = useState('');
  const { top } = useSafeAreaInsets();
  const [sel, setSel] = useState(null);
  const list = MENU.filter((m) => (m.name + m.desc + m.tag).toLowerCase().includes(q.toLowerCase()));
  const single = () => {
    if (!sel) return Alert.alert('Pick a tiffin', 'Tap a menu item to choose your plate.');
    navigation.navigate('Address', { item: sel });
  };
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <LinearGradient colors={[C.green, C.green2]} style={[st.homeTop, { paddingTop: top + 14 }]}>
        <Text style={{ color: '#BFE3D3' }}>Delivering to</Text>
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }} numberOfLines={1}>{user.address.text}</Text>
        {USE_API && (
          <Text style={{ color: '#BFE3D3', marginTop: 6 }}>
            {nearest.loading ? 'Finding your nearest mess…' : nearest.mess
              ? `Cooked by ${nearest.mess.name} · ${(nearest.mess.distance_m / 1000).toFixed(1)} km away`
              : nearest.error}
          </Text>
        )}
        <View style={st.search}>
          <Ionicons name="search" size={18} color={C.mute} />
          <TextInput value={q} onChangeText={setQ} placeholder="Search thali, paneer, today's menu" placeholderTextColor="#9AA8A1" style={{ flex: 1, marginLeft: 8, color: C.ink }} />
        </View>
      </LinearGradient>
      <FlatList data={list} keyExtractor={(i) => i.id} contentContainerStyle={{ padding: 16, paddingBottom: 150 }}
        ListEmptyComponent={<Text style={{ textAlign: 'center', color: C.mute, marginTop: 40 }}>Nothing matches “{q}”. Try “thali” or “paneer”.</Text>}
        ListHeaderComponent={<Text style={st.h2}>Today's menu</Text>}
        renderItem={({ item, index }) => (
          <FadeIn delay={index * 70}>
            <Press onPress={() => setSel(item)} style={[st.menuCard, sel?.id === item.id && { borderColor: C.green2, borderWidth: 2 }]}>
              <View style={st.emoji}><Text style={{ fontSize: 34 }}>{item.emoji}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '800', color: C.ink }}>{item.name}</Text>
                <Text style={{ color: C.mute, marginTop: 2 }} numberOfLines={2}>{item.desc}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                  <Text style={{ fontSize: 17, fontWeight: '800', color: C.green }}>₹{item.price}</Text>
                  <Text style={st.chip}>{item.tag}</Text>
                </View>
              </View>
              {sel?.id === item.id && <Ionicons name="checkmark-circle" size={24} color={C.green2} />}
            </Press>
          </FadeIn>
        )} />
      <View style={st.actions}>
        <Btn title={sel ? `Single Plate · ₹${sel.price}` : 'Single Plate'} onPress={single} style={{ flex: 1 }} />
        <Btn title="Monthly Plan" kind="gold" onPress={() => navigation.navigate('VIP')} style={{ flex: 1 }} />
      </View>
    </View>
  );
}
