import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { getOrders } from '../../services/orderService';

const OrdersScreen = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  console.log('orders : ', orders);

  const fetchOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data.orders);
    } catch (error) {
      console.log('Orders error:', error);
    }
  };

  const renderOrder = ({ item }) => {
    const totalItems = item.items.reduce((sum, i) => sum + i.quantity, 0);

    const itemsSummary = item.items
      .map(i => `${i.quantity}x ${i.product_name}`)
      .join(', ');

    return (
      <View style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>Success</Text>
          </View>
        </View>
        <Text style={styles.title}>Order #{item.id}</Text>
        <Text style={styles.date}>
          {new Date(item.created_at).toLocaleString()}
        </Text>

        <Text style={styles.items} numberOfLines={2}>
          {itemsSummary}
        </Text>

        <View style={styles.divider} />
        <View style={styles.bottomRow}>
          <Text style={styles.total}>
            {totalItems} Item · ₹{item.total_amount}
          </Text>
          <View
            style={{ backgroundColor: '#ff5b31', padding: 7, borderRadius: 10 }}
          >
            <Text style={{ color: 'white' }}>Status : {item.status}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <FlatList
      data={orders}
      keyExtractor={item => item.id.toString()}
      renderItem={renderOrder}
      contentContainerStyle={{ paddingVertical: 10 }}
    />
  );
};

export default OrdersScreen;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    borderBottomWidth: 1,
    paddingHorizontal: 20,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  statusBadge: {
    backgroundColor: '#2ecc71',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },

  detailsText: {
    fontSize: 13,
    fontWeight: '500',
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
  },

  date: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },

  items: {
    fontSize: 13,
    marginTop: 8,
    color: '#333',
  },

  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 12,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  total: {
    fontSize: 14,
    fontWeight: '600',
  },

  reorderBtn: {
    borderWidth: 1,
    borderColor: '#f39c12',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },

  reorderText: {
    color: '#f39c12',
    fontWeight: '600',
    fontSize: 13,
  },
});
