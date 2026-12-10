import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/home/HomeScreen';
import VipScreen from '../screens/vip/VipScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import { TabBar } from './TabBar';

const Tab = createBottomTabNavigator();

export const Tabs = () => (
  <Tab.Navigator tabBar={(p) => <TabBar {...p} />} screenOptions={{ headerShown: false }}>
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="VIP" component={VipScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);
