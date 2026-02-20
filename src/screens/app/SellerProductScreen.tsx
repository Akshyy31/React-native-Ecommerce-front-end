import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { getSellerProducts } from '../../services/orderService';
import { useNavigation } from '@react-navigation/native';

const SellerProductsScreen = () => {
  const navigation = useNavigation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getSellerProducts();
      setProducts(data);
    } catch (error) {
      console.log('Error:', error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => {
    const hasDiscount =
      item.discount_price &&
      parseFloat(item.discount_price) < parseFloat(item.price);

    return (
      <View>
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>

          <View style={styles.priceRow}>
            {hasDiscount ? (
              <>
                <Text style={styles.discountPrice}>
                  ₹ {item.discount_price}
                </Text>
                <Text style={styles.originalPrice}>₹ {item.price}</Text>
              </>
            ) : (
              <Text style={styles.discountPrice}>₹ {item.price}</Text>
            )}
          </View>

          <Text style={styles.stock}>
            Currrent Stock: {item.stock_quantity}
          </Text>
          <View style={{ marginTop: 20 }}>
            <Pressable
              onPress={() =>
                navigation.navigate('SellerProductDetail', {
                  productId: item.id,
                })
              }
              style={{
                width: 100,
                backgroundColor: 'black',
                padding: 6,
                borderRadius: 10,
              }}
            >
              <Text style={{ color: 'white', paddingLeft: 5 }}>
                View Details
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  return (
    <FlatList
      data={products}
      keyExtractor={item => item.id.toString()}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 16 }}
    />
  );
};

export default SellerProductsScreen;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#784949',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  discountPrice: {
    fontSize: 15,
    fontWeight: '600',
    color: 'green',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    color: 'gray',
    textDecorationLine: 'line-through',
  },
  stock: {
    marginTop: 6,
    fontSize: 14,
    color: '#444',
  },
});
