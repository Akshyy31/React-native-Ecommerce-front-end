import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SellerDashboard from '../screens/app/SellerDashboard';
import AddProductScreen from '../screens/app/AddProductScreen';
import SellerProductScreen from '../screens/app/SellerProductScreen';
import SellerProductDetailScreen from '../screens/app/SellerProductDetailScreen';

const Stack = createNativeStackNavigator();

const SellerNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SellerDashboard" component={SellerDashboard} />
      <Stack.Screen name="AddProduct" component={AddProductScreen} />
      <Stack.Screen name="sellerproducts" component={SellerProductScreen} />
      <Stack.Screen
        name="SellerProductDetail"
        component={SellerProductDetailScreen}
      />
    </Stack.Navigator>
  );
};

export default SellerNavigator;
