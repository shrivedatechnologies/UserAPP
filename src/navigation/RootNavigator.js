import React from "react";
import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { C } from "../theme/colors";
import { useApp } from "../context/AppContext";
import AuthScreen from "../screens/auth/AuthScreen";
import AddressScreen from "../screens/order/AddressScreen";
import PayScreen from "../screens/order/PayScreen";
import TrackingScreen from "../screens/order/TrackingScreen";
import VipKycScreen from "../screens/vip/VipKycScreen";
import SetCardPasswordScreen from "../screens/vip/SetCardPasswordScreen";
import { Tabs } from "./AppTabs";

const Stack = createNativeStackNavigator();

export function RootNavigator() {
  const { ready, user, activeOrder } = useApp();
  if (!ready) return <View style={{ flex: 1, backgroundColor: C.green }} />;
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false, animation: "slide_from_right" }}
      >
        {!user ? (
          <Stack.Screen name="Auth" component={AuthScreen} />
        ) : activeOrder ? (
          <Stack.Screen
            name="Tracking"
            component={TrackingScreen}
            options={{ gestureEnabled: false }}
          />
        ) : (
          <>
            <Stack.Screen name="Tabs" component={Tabs} />
            <Stack.Screen name="Address" component={AddressScreen} />
            <Stack.Screen name="VipKyc" component={VipKycScreen} />
            <Stack.Screen name="Pay" component={PayScreen} />
            <Stack.Screen
              name="SetCardPassword"
              component={SetCardPasswordScreen}
              options={{ gestureEnabled: false }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
