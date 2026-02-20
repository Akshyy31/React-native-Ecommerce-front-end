import { View, Text } from 'react-native';

const SplashScreen = () => {
  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center',backgroundColor:'black' }}>
      <Text style={{fontSize:29,color:'white'}}>Cartify !</Text>
    </View>
  );
};

export default SplashScreen;
