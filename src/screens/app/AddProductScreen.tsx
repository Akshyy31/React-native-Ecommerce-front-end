import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '../../app/hooks';
import { createProduct } from '../../redux/product/productThunk';
import { getCategories } from '../../services/orderService';
import { launchImageLibrary } from 'react-native-image-picker';

const AddProductScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [discountPrice, setDiscountPrice] = useState('');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<any[]>([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const pickImages = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 0,
    });

    if (result.didCancel) return;

    if (result.assets) {
      setImages(result.assets);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.log('Category error:', error);
    }
  };

  const handleCreateProduct = async () => {
    if (!name || !price || !stock || !selectedCategory) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    try {
      const formData = new FormData();

      formData.append('name', name);
      formData.append('category', selectedCategory.toString());
      formData.append('description', description);
      formData.append('price', price);
      formData.append('discount_price', discountPrice);
      formData.append('stock_quantity', stock);

      images.forEach((img, index) => {
        formData.append('images', {
          uri: img.uri,
          name: img.fileName || `product_${index}.jpg`,
          type: img.type || 'image/jpeg',
        } as any);
      });

      await dispatch(createProduct(formData)).unwrap();

      Alert.alert('Success', 'Product created successfully');
      navigation.goBack();
    } catch (err: any) {
      Alert.alert('Error', JSON.stringify(err));
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Product Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Price</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <Text style={styles.label}>Discount Price</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={discountPrice}
        onChangeText={setDiscountPrice}
      />

      <Text style={styles.label}>Stock Quantity</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={stock}
        onChangeText={setStock}
      />

      <Text style={styles.label}>Category</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedCategory}
          onValueChange={itemValue => setSelectedCategory(itemValue)}
        >
          <Picker.Item label="Select Category" value="" />
          {categories.map(cat => (
            <Picker.Item key={cat.id} label={cat.name} value={cat.id} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        multiline
        value={description}
        onChangeText={setDescription}
      />
      <Text style={styles.label}>Images</Text>

      <TouchableOpacity style={styles.imageBtn} onPress={pickImages}>
        <Text style={{ color: '#fff' }}>Select Images</Text>
      </TouchableOpacity>

      <Text style={{ marginBottom: 20 }}>
        {images.length} image(s) selected
      </Text>

      <TouchableOpacity style={styles.submitBtn} onPress={handleCreateProduct}>
        <Text style={styles.submitText}>Create Product</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default AddProductScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  label: {
    marginBottom: 5,
    fontWeight: '600',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
  },

  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 20,
  },

  submitBtn: {
    backgroundColor: '#2ecc71',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },

  submitText: {
    color: '#fff',
    fontWeight: '600',
  },
  imageBtn: {
    backgroundColor: '#3498db',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
});
