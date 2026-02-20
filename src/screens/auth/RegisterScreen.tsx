import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Formik } from 'formik';
import { useAppDispatch } from '../../app/hooks';
import { registerUser } from '../../redux/authThunk';
import { registerSchema } from '../../validationschema/schemas';
import { useNavigation } from '@react-navigation/native';

const RegistrationScreen = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const [role, setRole] = useState<'customer' | 'seller'>('customer');

  const initialValues = {
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirm_password: '',
    business_name: '',
    business_address: '',
    gst_number: '',
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Create Account</Text>

        <View style={styles.roleSwitch}>
          <Pressable
            style={[
              styles.roleButton,
              role === 'customer' && styles.activeRole,
            ]}
            onPress={() => setRole('customer')}
          >
            <Text
              style={[
                styles.roleText,
                role === 'customer' && styles.activeRoleText,
              ]}
            >
              Customer
            </Text>
          </Pressable>

          <Pressable
            style={[styles.roleButton, role === 'seller' && styles.activeRole]}
            onPress={() => setRole('seller')}
          >
            <Text
              style={[
                styles.roleText,
                role === 'seller' && styles.activeRoleText,
              ]}
            >
              Seller
            </Text>
          </Pressable>
        </View>

        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={registerSchema(role)}
          onSubmit={async (values, { resetForm }) => {
            try {
              const resultAction = await dispatch(
                registerUser({
                  ...values,
                  email: values.email.toLowerCase(),
                  role,
                }),
              );

              if (registerUser.fulfilled.match(resultAction)) {
                resetForm();
                navigation.navigate('Login');
              } else {
                console.log('Registration failed');
              }
            } catch (error) {
              console.log(error);
            }
          }}
        >
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
          }) => (
            <>
              {[
                'first_name',
                'last_name',
                'username',
                'email',
                'phone',
                'password',
                'confirm_password',
              ].map(field => (
                <View key={field} style={styles.inputWrapper}>
                  <TextInput
                    placeholder={field.replace('_', ' ')}
                    secureTextEntry={
                      field === 'password' || field === 'confirm_password'
                    }
                    style={styles.input}
                    value={(values as any)[field]}
                    onChangeText={handleChange(field)}
                    onBlur={handleBlur(field)}
                    autoCapitalize="none"
                  />
                  {touched[field as keyof typeof values] &&
                    errors[field as keyof typeof values] && (
                      <Text style={styles.errorText}>
                        {errors[field as keyof typeof values]}
                      </Text>
                    )}
                </View>
              ))}

              {role === 'seller' && (
                <>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      placeholder="Business Name"
                      style={styles.input}
                      value={values.business_name}
                      onChangeText={handleChange('business_name')}
                      onBlur={handleBlur('business_name')}
                    />
                    {touched.business_name && errors.business_name && (
                      <Text style={styles.errorText}>
                        {errors.business_name}
                      </Text>
                    )}
                  </View>

                  <View style={styles.inputWrapper}>
                    <TextInput
                      placeholder="Business Address"
                      style={styles.input}
                      value={values.business_address}
                      onChangeText={handleChange('business_address')}
                      onBlur={handleBlur('business_address')}
                    />
                    {touched.business_address && errors.business_address && (
                      <Text style={styles.errorText}>
                        {errors.business_address}
                      </Text>
                    )}
                  </View>

                  <View style={styles.inputWrapper}>
                    <TextInput
                      placeholder="GST Number"
                      style={styles.input}
                      value={values.gst_number}
                      onChangeText={handleChange('gst_number')}
                      onBlur={handleBlur('gst_number')}
                      autoCapitalize="characters"
                    />
                    {touched.gst_number && errors.gst_number && (
                      <Text style={styles.errorText}>{errors.gst_number}</Text>
                    )}
                  </View>
                </>
              )}

              <Pressable style={styles.button} onPress={() => handleSubmit()}>
                <Text style={styles.buttonText}>Register</Text>
              </Pressable>
            </>
          )}
        </Formik>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default RegistrationScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
  },
  roleSwitch: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  roleButton: {
    flex: 1,
    padding: 12,
    backgroundColor: '#eee',
    alignItems: 'center',
    borderRadius: 8,
  },
  activeRole: {
    backgroundColor: '#000',
  },
  roleText: {
    fontWeight: '500',
  },
  activeRoleText: {
    color: '#fff',
  },
  inputWrapper: {
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
  button: {
    backgroundColor: '#000',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
