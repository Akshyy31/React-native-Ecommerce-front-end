import React, { useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';

const categories = ['All Items', 'Electronics', 'Fashion', 'Grocery'];
interface Props {
  selected: string;
  onSelect: (category: string) => void;
}

const CategoryTabs = ({ selected, onSelect }: Props) => {
  return (
    <FlatList
      data={categories}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={item => item}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => {
        const isActive = selected === item;

        return (
          <Pressable
            style={[styles.tab, isActive && styles.activeTab]}
            onPress={() => onSelect(item)}
          >
            <Text style={[styles.Text, isActive && styles.activeText]}>
              {item}
            </Text>
          </Pressable>
        );
      }}
    />
  );
};

export default CategoryTabs;

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#b3b2b2',
    backgroundColor: '#fdfdfd',
    marginRight: 10,
  },
  activeTab: {
    backgroundColor: '#000',
    borderColor: '#000',
  },
  Text: {
    fontSize: 13,
    color: '#333',
  },
  activeText: {
    color: '#fff',
  },
});
