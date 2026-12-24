import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import {useNavigation, CommonActions} from '@react-navigation/native';

const AdminDashboardScreen = ({route}: any) => {
  const navigation = useNavigation<any>();
  const user = route.params?.user;
  const token = route.params?.token;

  const handleLogout = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: 'Login'}],
      }),
    );
  };

  const statistics = [
    {title: 'Total Students', value: '0', icon: '👨‍🎓'},
    {title: 'Lost Reports', value: '0', icon: '📋'},
    {title: 'CCTV Found Items', value: '0', icon: '📹'},
    {title: 'Successful Matches', value: '0', icon: '🔍'},
  ];

  const modules = [
    {title: 'Manage Students', description: 'View students by college, department and semester', icon: '👥'},
    {title: 'Lost Reports', description: 'Monitor student lost-item reports', icon: '📋'},
    {title: 'Found Items', description: 'View items detected through CCTV and AI', icon: '📷'},
    {title: 'Matches & Claims', description: 'Review matches and student claims', icon: '🔗'},
    {title: 'CCTV Cameras', description: 'Monitor registered campus cameras', icon: '🎥'},
    {title: 'Reports & Analytics', description: 'View system activity and statistics', icon: '📊'},
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content"  />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerSubtitle}>SMART LOST & FOUND</Text>
            <Text style={styles.headerTitle}>Admin Dashboard</Text>
          </View>

          <TouchableOpacity style={styles.profileIcon}>
            <Text style={styles.profileText}>A</Text>
          </TouchableOpacity>
        </View>

        {/* Welcome */}
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>
            Welcome, {user?.name || 'Administrator'}!
          </Text>
          <Text style={styles.welcomeSubtitle}>
            Here's your campus recovery overview.
          </Text>
        </View>

        {/* Statistics */}
        <Text style={styles.sectionTitle}>Overview</Text>

        <View style={styles.statisticsContainer}>
          {statistics.map((item, index) => (
            <View style={styles.statCard} key={index}>
              <Text style={styles.statIcon}>{item.icon}</Text>
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statTitle}>{item.title}</Text>
            </View>
          ))}
        </View>

        {/* Management Modules */}
        <Text style={styles.sectionTitle}>Management</Text>

        {modules.map((item, index) => (
  <TouchableOpacity
    key={index}
    style={styles.moduleCard}
    activeOpacity={0.7}
    onPress={() => {
      if (item.title === 'Manage Students') {
        navigation.navigate('ManageStudents', {token});
      }
    }}>

            <View style={styles.moduleIconContainer}>
              <Text style={styles.moduleIcon}>{item.icon}</Text>
            </View>

            <View style={styles.moduleDetails}>
              <Text style={styles.moduleTitle}>{item.title}</Text>
              <Text style={styles.moduleDescription}>
                {item.description}
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}>
          <Text style={styles.logoutText}>LOGOUT</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Smart Lost & Found System
        </Text>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },

  header: {
    backgroundColor: '#102442',
    paddingHorizontal: 22,
    paddingTop: 45,
    paddingBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerSubtitle: {
    color: '#8DB7FF',
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: 'bold',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 5,
  },

  profileIcon: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: '#1557D5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  welcomeContainer: {
    padding: 22,
  },

  welcomeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#102442',
  },

  welcomeSubtitle: {
    color: '#777777',
    marginTop: 6,
    fontSize: 13,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#102442',
    marginHorizontal: 22,
    marginBottom: 15,
    marginTop: 5,
  },

  statisticsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    marginBottom: 20,
  },

  statCard: {
    width: '46%',
    backgroundColor: '#FFFFFF',
    margin: '2%',
    padding: 16,
    borderRadius: 14,
    elevation: 2,
  },

  statIcon: {
    fontSize: 25,
  },

  statValue: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1557D5',
    marginTop: 10,
  },

  statTitle: {
    fontSize: 12,
    color: '#666666',
    marginTop: 5,
  },

  moduleCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginBottom: 12,
    padding: 15,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },

  moduleIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EAF1FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  moduleIcon: {
    fontSize: 23,
  },

  moduleDetails: {
    flex: 1,
    marginLeft: 13,
  },

  moduleTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#102442',
  },

  moduleDescription: {
    fontSize: 11,
    color: '#777777',
    marginTop: 5,
  },

  arrow: {
    fontSize: 27,
    color: '#1557D5',
    marginLeft: 5,
  },

  logoutButton: {
    backgroundColor: '#D93025',
    marginHorizontal: 22,
    marginTop: 15,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  logoutText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },

  footer: {
    textAlign: 'center',
    color: '#999999',
    fontSize: 11,
    marginVertical: 25,
  },
});

export default AdminDashboardScreen;