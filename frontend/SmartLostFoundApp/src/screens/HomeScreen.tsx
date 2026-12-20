import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const categories = [
  { name: 'Keys', icon: '🔑', color: '#F5A623' },
  { name: 'Phones', icon: '📱', color: '#526CE5' },
  { name: 'Watches', icon: '⌚', color: '#A13DE5' },
  { name: 'Bags', icon: '🎒', color: '#444444' },
];

const recentItems = [
  { name: 'Apple Watch', time: '3 mins ago', icon: '⌚', color: '#F0E5FF' },
  { name: 'House Keys', time: '32 mins ago', icon: '🔑', color: '#FFF0D9' },
  { name: 'Backpack', time: '3 hours ago', icon: '🎒', color: '#E5F5E5' },
  { name: 'iPhone 14', time: 'Yesterday', icon: '📱', color: '#E5EBFF' },
];

function HomeScreen({ navigation, route }: any) {
  const user = route.params?.user;

  const studentName = user?.name || 'Student';

  return (

    <View style={styles.container}>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>

          <Text style={styles.menuIcon}>☰</Text>

          <Text style={styles.logo}>Lostify</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('Profile')}
          >
            <Text style={styles.profileIcon}>👤</Text>
          </TouchableOpacity>

        </View>

        {/* Welcome */}
        <View style={styles.welcomeContainer}>

          <Text style={styles.welcomeText}>
  Hello, {studentName} 👋
</Text>

          <Text style={styles.welcomeSubText}>
            Never lose track of your belongings.
          </Text>

        </View>

        {/* Search */}
        <TouchableOpacity
          style={styles.searchBox}
          onPress={() => navigation.navigate('Search')}
        >

          <TextInput
            placeholder="Search for keys, phones, bags etc."
            placeholderTextColor="#999"
            editable={false}
            style={styles.searchInput}
          />

          <Text style={styles.searchIcon}>⌕</Text>

        </TouchableOpacity>

        {/* Report Lost Item */}
        <TouchableOpacity
          style={styles.reportCard}
          onPress={() => navigation.navigate('ReportLost')}
        >

          <View>

            <Text style={styles.reportTitle}>
              Lost Something?
            </Text>

            <Text style={styles.reportDescription}>
              Report your lost item here.
            </Text>

            <Text style={styles.reportButton}>
              + Report Lost Item
            </Text>

          </View>

          <Text style={styles.reportIcon}>📦</Text>

        </TouchableOpacity>

        {/* Categories */}
        <Text style={styles.sectionTitle}>
          Browse Categories
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >

          {categories.map((item, index) => (

            <TouchableOpacity
              key={index}
              style={[
                styles.categoryCard,
                { backgroundColor: item.color },
              ]}
              onPress={() => navigation.navigate('Search')}
            >

              <Text style={styles.categoryIcon}>
                {item.icon}
              </Text>

              <Text style={styles.categoryName}>
                {item.name}
              </Text>

            </TouchableOpacity>

          ))}

        </ScrollView>

        {/* Recently Found */}
        <View style={styles.recentContainer}>

          <View style={styles.recentHeader}>

            <Text style={styles.recentTitle}>
              Recently Found
            </Text>

            <TouchableOpacity
              onPress={() => navigation.navigate('Search')}
            >
              <Text style={styles.viewAll}>
                View All →
              </Text>
            </TouchableOpacity>

          </View>

          {recentItems.map((item, index) => (

            <TouchableOpacity
              style={styles.itemCard}
              key={index}
            >

              <View
                style={[
                  styles.itemIcon,
                  { backgroundColor: item.color },
                ]}
              >

                <Text style={styles.itemEmoji}>
                  {item.icon}
                </Text>

              </View>

              <View style={styles.itemDetails}>

                <Text style={styles.itemName}>
                  {item.name}
                </Text>

                <Text style={styles.itemTime}>
                  {item.time}
                </Text>

              </View>

              <Text style={styles.itemArrow}>›</Text>

            </TouchableOpacity>

          ))}

        </View>

      </ScrollView>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#171717',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingVertical: 15,
  },

  menuIcon: {
    color: 'white',
    fontSize: 25,
  },

  logo: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },

  profileIcon: {
    fontSize: 25,
  },

  welcomeContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
  },

  welcomeText: {
    color: 'white',
    fontSize: 23,
    fontWeight: 'bold',
  },

  welcomeSubText: {
    color: '#AAAAAA',
    fontSize: 13,
    marginTop: 7,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 18,
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 48,
  },

  searchInput: {
    flex: 1,
    color: '#222',
    fontSize: 13,
  },

  searchIcon: {
    fontSize: 27,
    color: '#222',
  },

  reportCard: {
    backgroundColor: '#526CE5',
    marginHorizontal: 18,
    marginTop: 22,
    borderRadius: 18,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  reportTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  reportDescription: {
    color: '#E5E9FF',
    fontSize: 12,
    marginTop: 7,
  },

  reportButton: {
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 15,
  },

  reportIcon: {
    fontSize: 45,
  },

  sectionTitle: {
    color: 'white',
    fontSize: 17,
    fontWeight: '600',
    marginHorizontal: 20,
    marginTop: 28,
    marginBottom: 15,
  },

  categoryScroll: {
    paddingLeft: 15,
  },

  categoryCard: {
    width: 105,
    height: 100,
    borderRadius: 15,
    marginRight: 12,
    padding: 15,
    justifyContent: 'space-between',
  },

  categoryIcon: {
    fontSize: 27,
  },

  categoryName: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },

  recentContainer: {
    backgroundColor: '#FFFFFF',
    marginTop: 30,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    minHeight: 400,
  },

  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  recentTitle: {
    fontSize: 19,
    color: '#222',
    fontWeight: '600',
  },

  viewAll: {
    color: '#526CE5',
    fontSize: 13,
  },

  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },

  itemIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },

  itemEmoji: {
    fontSize: 21,
  },

  itemDetails: {
    flex: 1,
    marginLeft: 13,
  },

  itemName: {
    color: '#222',
    fontSize: 14,
    fontWeight: '600',
  },

  itemTime: {
    color: '#999',
    fontSize: 12,
    marginTop: 5,
  },

  itemArrow: {
    color: '#777',
    fontSize: 25,
  },

});

export default HomeScreen;