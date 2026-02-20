import { NavigationContainer } from '@react-navigation/native';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { initializeAuth } from '../redux/authThunk';
import SplashScreen from '../screens/SplashScreen';
import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator';
import SellerNavigator from './SellerNavigator';
import BottomTabs from './BottomTabs';

const RootNavigator = () => {
  const dispatch = useAppDispatch();
  const { token, user, isInitializing } = useAppSelector(state => state.auth);
  console.log('user : ', user);

  useEffect(() => {
    dispatch(initializeAuth());
  }, [dispatch]);

  if (isInitializing) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      {!token ? (
        <AuthNavigator />
      ) : user?.role === 'seller' ? (
        <SellerNavigator />
      ) : (
        <AppNavigator />
      )}
     
    </NavigationContainer>
  );
};

export default RootNavigator;
