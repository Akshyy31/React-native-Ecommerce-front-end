import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  Pressable,
} from 'react-native';
import { Product } from '../redux/product/productTypes';
import { BASE_URL } from '../utils/constants';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width / 2 - 20;

interface Props {
  product: Product;
  onPress?: () => void;
}

const ProductCard = ({ product, onPress }: Props) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {product.primary_image && (
        <Image
          source={{ uri: BASE_URL + product.primary_image }}
          style={styles.image}
        />
      )}

      <View style={styles.details}>
        <Text numberOfLines={1} style={styles.name}>
          {product.name}
        </Text>

        <View style={styles.ratingRow}>
          <Text style={styles.star}>⭐</Text>
          <Text style={styles.rating}>{product.rating ?? 0}</Text>
        </View>

        <Text style={styles.price}>₹{product.discount_price}</Text>
      </View>
    </Pressable>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 10,
    marginBottom: 15,
    marginHorizontal: 5,
    elevation: 3,
  },
  image: {
    height: 130,
    borderRadius: 10,

    backgroundColor: '#3ea465',
  },
  details: {
    marginTop: 8,
  },
  name: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  star: {
    fontSize: 12,
    marginRight: 3,
  },
  rating: {
    fontSize: 12,
    color: '#555',
  },
  price: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: '700',
  },
});
