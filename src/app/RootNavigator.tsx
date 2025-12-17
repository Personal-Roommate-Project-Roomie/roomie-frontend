import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';
import ChatScreen from './chat/ChatScreen';
import JournalScreen from './journal/JournalScreen';
import ProgressScreen from './progress/ProgressScreen';
import RemindersScreen from './reminders/RemindersScreen';
import { theme } from '../utils/theme';
import SwipeableTabNavigator from '../components/SwipeableTabNavigator';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

type TabIconProps = {
  label: string;
  focused: boolean;
};

function TabIcon({ label, focused }: TabIconProps) {
  return (
    <View
      style={{
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
        backgroundColor: focused ? theme.colors.surfaceElevated : 'transparent',
      }}
    >
      <Text
        style={{
          color: focused ? theme.colors.primary : theme.colors.textSecondary,
          fontWeight: focused ? '700' : '500',
        }}
      >
        {label}
      </Text>
    </View>
  );
}

function HomeTabs() {
  const tabNames = ['Chat', 'Journal', 'Progress', 'Reminders'];
  
  return (
    <SwipeableTabNavigator tabNames={tabNames}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            height: 64,
            paddingBottom: 10,
            paddingTop: 8,
          },
          tabBarLabelStyle: { fontSize: 12 },
        }}
      >
      <Tab.Screen
        name="Chat"
        component= {ChatScreen}
        options={{
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon label="Chat" focused={focused} />,
          tabBarLabel: () => null,
        }}
      />
      <Tab.Screen
        name="Journal"
        component={JournalScreen}
        options={{
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon label="Journal" focused={focused} />,
          tabBarLabel: () => null,
        }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon label="Progress" focused={focused} />,
          tabBarLabel: () => null,
        }}
      />
      <Tab.Screen
        name="Reminders"
        component={RemindersScreen}
        options={{
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon label="Reminders" focused={focused} />,
          tabBarLabel: () => null,
        }}
      />
    </Tab.Navigator>
    </SwipeableTabNavigator>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeTabs}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
