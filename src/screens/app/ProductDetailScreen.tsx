import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  Dimensions,
  Pressable,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { getProductDetail } from '../../redux/product/productdetailThunk';
import { BASE_URL } from '../../utils/constants';
import ReviewSection from '../../components/ReviewSection';
import { addToCartApi } from '../../services/cartService';

const { width } = Dimensions.get('window');

const ProductDetailScreen = () => {
  const route = useRoute<any>();
  const dispatch = useAppDispatch();
  const { product, loading } = useAppSelector(state => state.productDetail);

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    dispatch(getProductDetail(route.params.id));
  }, []);

  const handleAddToCart = async () => {
    try {
      await addToCartApi(product.id, quantity);
      Alert.alert('Added to cart');
    } catch (error) {
      console.log(error);
      Alert.alert('Failed to add to cart');
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!product) return null;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 50 }}
      showsVerticalScrollIndicator={false}
    >
      <FlatList
        data={product.images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <Image
            source={{ uri: BASE_URL + item.image }}
            style={styles.image}
            resizeMode="contain"
          />
        )}
      />

      <View style={styles.content}>

        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.rating}>
          ⭐ {product.rating} ({product.review_count} reviews)
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.discountPrice}>₹{product.discount_price}</Text>
          <Text style={styles.originalPrice}>₹{product.price}</Text>
        </View>
        <Text style={styles.description}>{product.description}</Text>
        <Text style={styles.stock}>
          {product.stock_quantity > 0
            ? `In Stock (${product.stock_quantity})`
            : 'Out of Stock'}
        </Text>

        <View style={styles.qtyRow}>
          <Pressable
            style={styles.qtyBtn}
            onPress={() => setQuantity(q => (q > 1 ? q - 1 : 1))}
          >
            <Text style={styles.qtyText}>-</Text>
          </Pressable>

          <Text style={styles.qtyValue}>{quantity}</Text>

          <Pressable
            style={styles.qtyBtn}
            onPress={() =>
              setQuantity(q => (q < product.stock_quantity ? q + 1 : q))
            }
          >
            <Text style={styles.qtyText}>+</Text>
          </Pressable>
        </View>

        <Pressable style={styles.cartBtn} onPress={handleAddToCart}>
          <Text style={styles.cartText}>Add to Cart</Text>
        </Pressable>
      </View>
      <View>
        <ReviewSection
          rating={product.rating}
          reviewCount={product.review_count}
          reviews={product.reviews}
        />
      </View>
    </ScrollView>
  );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: width,
    height: 300,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
  },
  rating: {
    marginTop: 8,
    color: '#555',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  discountPrice: {
    fontSize: 20,
    fontWeight: '700',
    marginRight: 10,
  },
  originalPrice: {
    fontSize: 16,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  description: {
    marginTop: 15,
    fontSize: 14,
    lineHeight: 22,
    color: '#444',
  },
  stock: {
    marginTop: 10,
    fontWeight: '600',
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  qtyBtn: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    color: '#fff',
    fontSize: 18,
  },
  qtyValue: {
    marginHorizontal: 20,
    fontSize: 16,
    fontWeight: '600',
  },
  cartBtn: {
    marginTop: 30,
    backgroundColor: '#000',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  cartText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
