import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import HomeCarousel from '../../components/HomeCarousal';
import CategoryTabs from '../../components/CategoryTabs';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { getProducts } from '../../redux/product/productThunk';
import ProductCard from '../../components/ProductCard';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { products } = useAppSelector(state => state.products);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    dispatch(getProducts({ search, category }));
  }, [search, category]);

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 40 }}

      ListHeaderComponent={
        <View>
          <View style={{ margin: 20 }}>
            <HomeCarousel />
          </View>

          <View style={styles.searchcontainer}>
            <TextInput
              placeholder="Search products..."
              style={styles.input}
              placeholderTextColor="#797878"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <View style={{ marginHorizontal: 20 }}>
            <CategoryTabs
              selected={category}
              onSelect={(cat) =>
                setCategory(cat === 'All Items' ? '' : cat)
              }
            />
          </View>

          <View style={{ marginTop: 20 }} />
        </View>
      }

      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onPress={() =>
            navigation.navigate('ProductDetails', { id: item.id })
          }
        />
      )}

      ListEmptyComponent={() => (
        <Text style={{ textAlign: 'center', marginTop: 40 }}>
          No products found
        </Text>
      )}
    />
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  searchcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
    marginVertical: 12,
    marginHorizontal: 20,
    width: 270,
    borderWidth: 1,
    borderColor: '#999999',
  },

  input: {
    marginLeft: 10,
    flex: 1,
    fontSize: 17,
  },
});