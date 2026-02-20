import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import { getSellerProductDetail } from '../../services/orderService';
import { BASE_URL } from '../../utils/constants';

const SellerProductDetailScreen = ({ route }: any) => {
  const { productId } = route.params;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const data = await getSellerProductDetail(productId);
      setProduct(data);
    } catch (error) {
      console.log(error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  if (!product) return null;

  const primaryImage =
    product.images.find(img => img.is_primary) || product.images[0];

  const hasDiscount =
    product.discount_price &&
    parseFloat(product.discount_price) < parseFloat(product.price);

  return (
    <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
      {/* Hero Image */}
      {primaryImage && (
        <Image
          source={{ uri: BASE_URL + primaryImage.image }}
          style={styles.heroImage}
        />
      )}

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{product.name}</Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: product.is_active ? '#2ecc71' : '#e74c3c' },
            ]}
          >
            <Text style={styles.statusText}>
              {product.is_active ? 'ACTIVE' : 'INACTIVE'}
            </Text>
          </View>
        </View>

        <Text style={styles.category}>{product.category_name}</Text>

        <View style={styles.priceSection}>
          {hasDiscount ? (
            <>
              <Text style={styles.discountPrice}>
                ₹ {product.discount_price}
              </Text>
              <Text style={styles.originalPrice}>₹ {product.price}</Text>
            </>
          ) : (
            <Text style={styles.discountPrice}>₹ {product.price}</Text>
          )}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Current Stock</Text>
          <Text style={styles.value}>{product.stock_quantity}</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.label}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
        <View style={styles.barcodeCard}>
          <Text style={styles.label}>Product Code</Text>
          <Text style={styles.code}>{product.product_code}</Text>

          {product.barcode_image && (
            <Image
              source={{ uri: BASE_URL + product.barcode_image }}
              style={styles.barcodeImage}
              resizeMode="contain"
            />
          )}
        </View>
      </View>
    </ScrollView>
  );
};

export default SellerProductDetailScreen;

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#f5f6fa',
  },

  heroImage: {
    width: '100%',
    height: 280,
  },

  content: {
    padding: 16,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    flex: 1,
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },

  category: {
    marginTop: 6,
    color: '#7f8c8d',
    fontSize: 14,
  },

  priceSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },

  discountPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#27ae60',
    marginRight: 10,
  },

  originalPrice: {
    fontSize: 16,
    textDecorationLine: 'line-through',
    color: '#7f8c8d',
    marginRight: 10,
  },

  discountBadge: {
    backgroundColor: '#f39c12',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },

  discountBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },

  infoCard: {
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
    elevation: 2,
  },

  label: {
    fontSize: 13,
    color: '#7f8c8d',
    marginBottom: 4,
  },

  value: {
    fontSize: 18,
    fontWeight: '600',
  },

  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#2c3e50',
  },

  barcodeCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    marginBottom: 30,
  },

  barcodeImage: {
    width: 220,
    height: 90,
    marginTop: 10,
  },

  code: {
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
