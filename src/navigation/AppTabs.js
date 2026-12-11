
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/home/HomeScreen";
import MenuScreen from "../screens/menu/MenuScreen";
// import OrdersScreen from "../screens/orders/OrdersScreen";
import VipScreen from "../screens/vip/VipScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";

import { TabBar } from "./TabBar";

const Tab = createBottomTabNavigator();

export const Tabs = () => (
  <Tab.Navigator
    tabBar={(props) => <TabBar {...props} />}
    screenOptions={{
      headerShown: false,
      lazy: true,
    }}
  >
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Menu" component={MenuScreen} />
    {/* <Tab.Screen name="Orders" component={OrdersScreen} /> */}
    <Tab.Screen name="VIP" component={VipScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);
