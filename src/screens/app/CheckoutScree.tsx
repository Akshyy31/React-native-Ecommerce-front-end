import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Modal,
} from 'react-native';
import { BASE_URL } from '../../utils/constants';
import PaymentModal from '../../components/PaymentModal';
import { checkoutApi } from '../../services/cartService';
import { useNavigation } from '@react-navigation/native';

const CheckoutScreen = ({ route }: any) => {
  const { cart } = route.params;

  const navigation = useNavigation<any>();

  const [paymentVisible, setPaymentVisible] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [successVisible, setSuccessVisible] = useState(false);

  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    address_line: '',
    city: '',
    state: '',
    postal_code: '',
  });

  // ✅ Confirm payment handler
  const handleConfirmPayment = async () => {
    if (!selectedPayment) {
      Alert.alert('Select payment method');
      return;
    }

    if (
      !form.full_name ||
      !form.phone ||
      !form.address_line ||
      !form.city ||
      !form.state ||
      !form.postal_code
    ) {
      Alert.alert('Fill all shipping details');
      return;
    }
    try {
      await checkoutApi(form);

      setPaymentVisible(false);
      setSuccessVisible(true);
    } catch (error: any) {
      Alert.alert('Checkout failed');
      console.log(error.response?.data);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Checkout</Text>
      <Text style={styles.sectionTitle}>Order Summary</Text>
      <FlatList
        data={cart.items}
        scrollEnabled={false}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.summaryItem}>
            <Image
              source={{ uri: `${BASE_URL}${item.primary_image}` }}
              style={styles.productImage}
              resizeMode="cover"
            />

            <View style={styles.summaryContent}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productMeta}>
                Qty: {item.quantity} × ₹{item.price}
              </Text>
              <Text style={styles.itemTotal}>₹{item.item_total}</Text>
            </View>
          </View>
        )}
      />
      <View style={styles.totalBox}>
        <Text>Subtotal: ₹{cart.subtotal}</Text>
        <Text>Tax: ₹{cart.tax}</Text>
        <Text>Shipping: ₹{cart.shipping}</Text>
        <Text style={styles.grandTotal}>Total: ₹{cart.total}</Text>
      </View>
      <Text style={styles.sectionTitle}>Shipping Details</Text>
      <TextInput
        placeholder="Full Name"
        style={styles.input}
        value={form.full_name}
        onChangeText={text => setForm({ ...form, full_name: text })}
      />

      <TextInput
        placeholder="Phone"
        style={styles.input}
        keyboardType="phone-pad"
        value={form.phone}
        onChangeText={text => setForm({ ...form, phone: text })}
      />

      <TextInput
        placeholder="Address Line"
        style={styles.input}
        value={form.address_line}
        onChangeText={text => setForm({ ...form, address_line: text })}
      />

      <TextInput
        placeholder="City"
        style={styles.input}
        value={form.city}
        onChangeText={text => setForm({ ...form, city: text })}
      />

      <TextInput
        placeholder="State"
        style={styles.input}
        value={form.state}
        onChangeText={text => setForm({ ...form, state: text })}
      />

      <TextInput
        placeholder="Postal Code"
        style={styles.input}
        keyboardType="numeric"
        value={form.postal_code}
        onChangeText={text => setForm({ ...form, postal_code: text })}
      />
      <TouchableOpacity
        style={styles.placeOrderBtn}
        onPress={() => setPaymentVisible(true)}
      >
        <Text style={styles.placeOrderText}>Place Order</Text>
      </TouchableOpacity>
      <PaymentModal
        visible={paymentVisible}
        selectedMethod={selectedPayment}
        onSelect={setSelectedPayment}
        onClose={() => setPaymentVisible(false)}
        onConfirm={handleConfirmPayment}
      />
      <Modal visible={successVisible} transparent animationType="fade">
        <View style={styles.successOverlay}>
          <View style={styles.successBox}>
            <Text style={styles.successTitle}>
              Order Placed Successfully 
            </Text>

            <Text style={styles.successText}>Thank you for your purchase!</Text>

            <TouchableOpacity
              style={styles.successButton}
              onPress={() => {
                setSuccessVisible(false);

                setForm({
                  full_name: '',
                  phone: '',
                  address_line: '',
                  city: '',
                  state: '',
                  postal_code: '',
                });

                setSelectedPayment(null);

                navigation.navigate('MainTabs', {
                  screen: 'Home',
                });
              }}
            >
              <Text style={styles.successButtonText}>Continue Shopping</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fb',
    paddingHorizontal: 16,
  },

  heading: {
    fontSize: 26,
    fontWeight: '700',
    marginVertical: 20,
    color: '#111',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 10,
    color: '#333',
  },

  /* =========================
     ORDER SUMMARY
  ========================= */

  summaryItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
  },

  productImage: {
    width: 75,
    height: 75,
    borderRadius: 10,
    marginRight: 12,
  },

  summaryContent: {
    flex: 1,
    justifyContent: 'center',
  },

  productName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
  },

  productMeta: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },

  itemTotal: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: 6,
    color: '#000',
  },

  totalBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    elevation: 2,
  },

  grandTotal: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 6,
    color: '#111',
  },

  /* =========================
     SHIPPING FORM
  ========================= */

  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    marginBottom: 12,
  },

  /* =========================
     PLACE ORDER BUTTON
  ========================= */

  placeOrderBtn: {
    backgroundColor: '#7B61FF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
    elevation: 3,
  },

  placeOrderText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  /* =========================
     SUCCESS MODAL
  ========================= */

  successOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  successBox: {
    backgroundColor: '#fff',
    width: '85%',
    padding: 25,
    borderRadius: 16,
    alignItems: 'center',
  },

  successTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    color: '#111',
  },

  successText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },

  successButton: {
    backgroundColor: '#7B61FF',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  successButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});
