import React from 'react';
import {Text} from 'react-native';

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

// Authentication
import LoginScreen from '../auth/LoginScreen';
import RegisterScreen from '../auth/RegisterScreen';

// Student Screens
import HomeScreen from '../student/screens/HomeScreen';
import SearchScreen from '../student/screens/SearchScreen';
import ReportLostScreen from '../student/screens/ReportLostScreen';
import MyReportsScreen from '../student/screens/MyReportsScreen';
import NotificationsScreen from '../student/screens/NotificationsScreen';
import ProfileScreen from '../student/screens/ProfileScreen';

// Admin Screens
import AdminDashboardScreen from '../admin/screens/AdminDashboardScreen';
import ManageStudentsScreen from '../admin/screens/ManageStudentsScreen';
import EditProfileScreen from '../student/screens/EditProfileScreen';
import ReportDetailsScreen from '../student/screens/ReportDetailsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TextIcon({icon}: {icon: string}) {
  return <Text style={{fontSize: 22, color: '#FFFFFF'}}>{icon}</Text>;
}

// Student Navigation
function MainTabs({route}: any) {
  const user = route.params?.user;
  const token = route.params?.token;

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
        initialParams={{user, token}}
        options={{
          tabBarLabel: 'Report',
          tabBarIcon: () => <TextIcon icon="+" />,
        }}
      />

      <Tab.Screen
        name="MyReports"
        component={MyReportsScreen}
        initialParams={{token}}
        options={{
          tabBarLabel: 'Reports',
          tabBarIcon: () => <TextIcon icon="▤" />,
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        initialParams={{user, token}}
        options={{
          tabBarIcon: () => <TextIcon icon="⚙" />,
        }}
      />
    </Tab.Navigator>
  );
}

// Admin Navigation
function AdminTabs({route}: any) {
  const user = route.params?.user;
  const token = route.params?.token;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#102442',
          height: 65,
          paddingBottom: 8,
          paddingTop: 5,
        },
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#AAB8CC',
      }}>
      <Tab.Screen
        name="AdminDashboard"
        component={AdminDashboardScreen}
        initialParams={{user, token}}
        options={{
          tabBarLabel: 'Dashboard',
          tabBarIcon: () => <TextIcon icon="⌂" />,
        }}
      />

      <Tab.Screen
        name="ManageStudents"
        component={ManageStudentsScreen}
        initialParams={{token}}
        options={{
          tabBarButton: () => null,
        }}
      />
    </Tab.Navigator>
  );
}

// Main Application Navigation
export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Login" component={LoginScreen} />

      <Stack.Screen name="Register" component={RegisterScreen} />

      <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen
  name="EditProfile"
  component={EditProfileScreen}
/>
      <Stack.Screen name="AdminTabs" component={AdminTabs} />
      <Stack.Screen name="ReportDetails" component={ReportDetailsScreen} options={{ headerShown: false }} />

      <Stack.Screen name="Notifications" component={NotificationsScreen} />
    </Stack.Navigator>
  );
}