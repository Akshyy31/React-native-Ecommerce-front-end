import { useCallback, useEffect, useState } from 'react';
import { getCartApi, updateCartItemApi } from '../../services/cartService';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
} from 'react-native';
import CartItem from '../../components/CartItem';
import CartSummary from '../../components/CartSummury';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

const CartScreen = () => {
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();
  console.log('cart s: ', cart);

  useFocusEffect(
    useCallback(() => {
      fetchCart();
    }, []),
  );

  const updateQuantity = async (itemId: number, newQty: number) => {
    try {
      const updatedCart = await updateCartItemApi(itemId, newQty);
      setCart(updatedCart);
    } catch (error) {
      console.log('Update failed', error);
    }
  };

  const fetchCart = async () => {
    try {
      const data = await getCartApi();
      setCart(data);
    } catch (error) {
      console.log('Cart fetch failed', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <ActivityIndicator style={{ alignItems: 'center' }} />;

  if (cart.items == 0)
    return (
      <Text style={{ fontSize: 35, textAlign: 'center', marginTop: 200 }}>
        Cart is Empty
      </Text>
    );

  return (
    <View style={{ backgroundColor: 'white' }}>
      <View>
        <Text style={{ textAlign: 'center', fontSize: 22, marginVertical: 25 }}>
          My cart Items
        </Text>
      </View>
      <View style={{ marginTop: 20 }}>
        <FlatList
          data={cart?.items}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <CartItem item={item} onUpdateQuantity={updateQuantity} />
          )}
        />
      </View>

      <View>
        <CartSummary cart={cart} />
        <View style={{ alignItems: 'center' }}>
          <Pressable
            onPress={() => {
              navigation.navigate('Checkout', { cart });
            }}
          >
            <Text>Checkout</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default CartScreen;
