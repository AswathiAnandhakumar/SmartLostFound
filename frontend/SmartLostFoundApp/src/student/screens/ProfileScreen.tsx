import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

export default function ProfileScreen({route, navigation}: any) {
  const user = route.params?.user;

  const studentName = user?.name || 'Student';

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            navigation.getParent()?.reset({
              index: 0,
              routes: [{name: 'Login'}],
            });
          },
        },
      ],
    );
  };

  const ProfileDetail = ({label, value}: any) => (
    <View style={styles.detailBox}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || 'Not provided'}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.heading}>My Profile</Text>

        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {studentName.charAt(0).toUpperCase()}
            </Text>
          </View>

          <Text style={styles.name}>{studentName}</Text>
          <Text style={styles.role}>
            {user?.role || 'STUDENT'}
          </Text>
          <TouchableOpacity
  style={styles.editButton}
  onPress={() =>
    navigation.navigate('EditProfile', {
      user,
      token: route.params?.token,
    })
  }>
  <Text style={styles.editButtonText}>✎  Edit Profile</Text>
</TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Personal Information</Text>

        <ProfileDetail label="Email Address" value={user?.email} />
        <ProfileDetail label="Phone Number" value={user?.phone} />

        <Text style={styles.sectionTitle}>Academic Information</Text>

        <ProfileDetail label="College" value={user?.college} />
        <ProfileDetail label="Department" value={user?.department} />
        <ProfileDetail label="Semester" value={user?.semester} />
      </ScrollView>

      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171717',
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 30,
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  profileHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#444444',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
  },

  name: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },

  role: {
    color: '#AAAAAA',
    marginTop: 5,
    fontSize: 14,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    marginTop: 10,
  },

  detailBox: {
    backgroundColor: '#252525',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },

  label: {
    color: '#999999',
    fontSize: 13,
    marginBottom: 6,
  },

  value: {
    color: '#FFFFFF',
    fontSize: 16,
  },

  bottomContainer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },

  logoutButton: {
    backgroundColor: '#D93636',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },

  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  editButton: {
  backgroundColor: '#3478F6',
  paddingVertical: 11,
  paddingHorizontal: 25,
  borderRadius: 10,
  marginTop: 15,
},

editButtonText: {
  color: '#FFFFFF',
  fontSize: 15,
  fontWeight: 'bold',
},
});