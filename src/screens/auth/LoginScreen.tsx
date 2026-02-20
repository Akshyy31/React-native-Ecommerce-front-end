import { useState } from 'react';
import { View, TextInput, Pressable, Text, StyleSheet } from 'react-native';
import { useAppDispatch } from '../../app/hooks';
import { loginUser } from '../../redux/authThunk';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    dispatch(loginUser({ username, password }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.topSection} />

      <View style={styles.card}>
        <Text style={styles.title}>Login</Text>
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#888"
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </Pressable>

        <Text style={styles.signupText}>
          Don't have any account?
          <Pressable
            onPress={() => {
              navigation.navigate('Register');
            }}
          >
            <Text style={styles.signupBold}>Sign Up</Text>
          </Pressable>
        </Text>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  topSection: {
    height: 180,
    backgroundColor: '#000',
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 24,
    marginTop: -40,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: -60,
    marginBottom: 20,
  },
  logoBox: {
    width: 70,
    height: 70,
    backgroundColor: '#000',
    borderRadius: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'left',
  },
  input: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#000',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  signupText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 13,
    color: '#555',
  },
  signupBold: {
    fontWeight: '600',
    color: '#000',
  },
});
