import React from 'react';
import {Text} from 'react-native';

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import ReportLostScreen from '../screens/ReportLostScreen';
import MyReportsScreen from '../screens/MyReportsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TextIcon({icon}: {icon: string}) {
  return <Text style={{fontSize: 22, color: '#FFFFFF'}}>{icon}</Text>;
}

// Main application tabs
function MainTabs({route}: any) {
  const user = route.params?.user;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#171717',
          height: 65,
          paddingBottom: 8,
          paddingTop: 5,
        },
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#AAAAAA',
      }}>
<Tab.Screen
  name="Home"
  component={HomeScreen}
  initialParams={{user}}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: () => <TextIcon icon="⌂" />,
        }}
      />

      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarIcon: () => <TextIcon icon="⌕" />,
        }}
      />

      <Tab.Screen
        name="ReportLost"
        component={ReportLostScreen}
        options={{
          tabBarLabel: 'Report',
          tabBarIcon: () => <TextIcon icon="+" />,
        }}
      />

      <Tab.Screen
        name="MyReports"
        component={MyReportsScreen}
        options={{
          tabBarLabel: 'Reports',
          tabBarIcon: () => <TextIcon icon="▤" />,
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: () => <TextIcon icon="⚙" />,
        }}
      />
    </Tab.Navigator>
  );
}

// Application navigation
export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{headerShown: false}}>

      <Stack.Screen name="Login" component={LoginScreen} />

      <Stack.Screen name="Register" component={RegisterScreen} />

      <Stack.Screen name="MainTabs" component={MainTabs} />

      <Stack.Screen name="Notifications" component={NotificationsScreen} />

    </Stack.Navigator>
  );
}