import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/app/HomeScreen';
import ProductDetailScreen from '../screens/app/ProductDetailScreen';
import BottomTabs from './BottomTabs';
import CheckoutScreen from '../screens/app/CheckoutScree';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="MainTabs"
        component={BottomTabs}
        options={{ headerShown: false }}
      />
      {/* <Stack.Screen name="Home" component={HomeScreen} /> */}
      <Stack.Screen name="ProductDetails" component={ProductDetailScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen}/>
    </Stack.Navigator>
  );
};

export default AppNavigator;
