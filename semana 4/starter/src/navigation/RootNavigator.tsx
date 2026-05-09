import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import SavedScreen from '../screens/SavedScreen';
import { HomeStackParamList, RootTabParamList } from './types';
import { useSavedStore } from '../stores/savedStore';

const Tab = createBottomTabNavigator<RootTabParamList>();
const Stack = createNativeStackNavigator<HomeStackParamList>();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Planetas' }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Detalle' }} />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  const savedCount = useSavedStore((state) => state.savedItems.length);

  return (
    <Tab.Navigator>
      <Tab.Screen name="Inicio" component={HomeStack} />
      <Tab.Screen
        name="Guardados"
        component={SavedScreen}
        options={{
          tabBarBadge: savedCount > 0 ? savedCount : undefined,
        }}
      />
    </Tab.Navigator>
  );
}
