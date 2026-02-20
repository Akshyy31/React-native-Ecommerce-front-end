import React from 'react';
import { Image, Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { BASE_URL } from '../utils/constants';

const CartItem = ({ item, onUpdateQuantity }: any) => {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: `${BASE_URL}${item.primary_image}` }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>

        <Text style={styles.price}>₹{item.price}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.quantity}>Qty: {item.quantity}</Text>
          <Text style={styles.total}>₹{item.item_total}</Text>
        </View>
        <View>
          <View style={styles.qtyBox}>
            <TouchableOpacity
              onPress={() => onUpdateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
            >
              <Text
                style={[styles.minus, item.quantity <= 1 && styles.disabled]}
              >
                –
              </Text>
            </TouchableOpacity>

            <Text style={styles.qty}>{item.quantity}</Text>

            <TouchableOpacity
              onPress={() => onUpdateQuantity(item.id, item.quantity + 1)}
            >
              <Text style={styles.plus}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CartItem;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    elevation: 2,
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 10,
  },

  details: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'space-between',
  },

  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
  },

  price: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },

  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  quantity: {
    fontSize: 14,
    color: '#555',
  },

  total: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4f4f4',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 4,
    width: 120,
    marginTop: 10,
  },

  qty: {
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 10,
  },

  minus: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    paddingRight: 8,
  },

  plus: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    paddingLeft: 8,
  },

  disabled: {
    opacity: 0.3,
  },
});
