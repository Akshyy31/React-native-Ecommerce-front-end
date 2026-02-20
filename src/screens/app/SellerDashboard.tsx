import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppDispatch } from '../../app/hooks';
import { logout } from '../../redux/authSlice';

const SellerDashboardScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();

  const handleConfirmLogout = async () => {
    await AsyncStorage.removeItem('access');
    await AsyncStorage.removeItem('refresh');
    await AsyncStorage.removeItem('user');

    dispatch(logout());
    navigation.navigate('Home')
  };

  return (
    <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Seller Dashboard</Text>
        <Pressable onPress={handleConfirmLogout}>
          <Text style={styles.logout}>Logout</Text>
        </Pressable>
      </View>

      {/* Stats Section */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}></Text>
          <Text style={styles.statLabel}>Products</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}></Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}></Text>
          <Text style={styles.statLabel}>Revenue</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}></Text>
          <Text style={styles.statLabel}>Stocks</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Manage</Text>

      <Pressable
        style={styles.actionCard}
        onPress={() => {
          navigation.navigate('sellerproducts');
        }}
      >
        <Text style={styles.actionText}>View My Products</Text>
      </Pressable>

      <Pressable
        style={styles.actionCard}
        onPress={() => navigation.navigate('AddProduct')}
      >
        <Text style={styles.actionText}>Add New Product</Text>
      </Pressable>

      <TouchableOpacity
        style={styles.floatingBtn}
        onPress={() => navigation.navigate('AddProduct')}
      >
        <Text style={styles.floatingText}>+</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default SellerDashboardScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  logout: {
    color: '#e74c3c',
    fontWeight: '600',
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  statCard: {
    backgroundColor: 'white',
    width: '48%',
    padding: 20,
    borderRadius: 14,
    elevation: 3,
  },

  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  statLabel: {
    marginTop: 5,
    color: '#7f8c8d',
  },

  sectionTitle: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 16,
    fontWeight: '600',
  },

  actionCard: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2,
  },

  actionText: {
    fontSize: 16,
    fontWeight: '600',
  },

  floatingBtn: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },

  floatingText: {
    fontSize: 30,
    color: 'white',
    marginTop: -2,
  },
});
