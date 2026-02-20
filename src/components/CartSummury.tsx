import { Text, View } from 'react-native';

const CartSummary = ({ cart }: any) => {
  return (
    <View style={{ padding: 16, borderTopWidth: 1 }}>
      <Text style={{ paddingVertical: 8 }}>Subtotal: ₹{cart.subtotal}</Text>
      <Text style={{ paddingVertical: 8 }}>Tax: ₹{cart.tax}</Text>
      <Text style={{ paddingVertical: 8 }}>Shipping: ₹{cart.shipping}</Text>
      <Text style={{ fontWeight: 'bold', fontSize: 18, paddingVertical: 8 }}>
        Total: ₹{cart.total}
      </Text>
    </View>
  );
};

export default CartSummary;
