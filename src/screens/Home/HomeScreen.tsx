import React from 'react';
import {
  View, Text, FlatList, TouchableOpacity, ScrollView, TextInput, Image,
} from 'react-native';

import styles from './styles';

import { services } from '../../data/services';
import { categories } from '../../data/categories';
import { products } from '../../data/products';

const HomeScreen = ({ navigation }: any) => {
  const featuredProducts = products.filter(item => item.isFeatured === true);
  const renderService = ({ item }: any) => (
    <TouchableOpacity
      style={styles.serviceCard}
      onPress={() =>
        navigation.navigate('ServiceListing', {
          serviceName: item.name,
        })
      }
    >
      <Image source={{ uri: item.image }} style={styles.serviceImage} />

      <Text style={styles.cardTitle}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderCategory = ({ item }: any) => (
    <TouchableOpacity
      style={styles.categoryCard}
      onPress={() =>
        navigation.getParent()?.navigate('MarketPlace', {
          categoryName: item.name,
        })
      }
    >
      <Image source={{ uri: item.image }} style={styles.categoryImage} />

      <Text style={styles.cardTitle}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderProduct = ({ item }: any) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() =>
        navigation.navigate('ProductDetail', {
          product: item,
        })
      }
    >
      <Image source={{ uri: item.image }} style={styles.productImage} />

      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>

        <Text>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      <View style={styles.header}>
      
      <View style={styles.brandRow}>
        <Text style={styles.logoIcon}>🌍</Text>
        <Text style={styles.brandName}>MHA EXPORT</Text>
      </View>

      <View style={styles.dividerLine} />

      <View style={styles.dropdownRow}>
        
        <View style={styles.selectorGroup}>
          <Text style={styles.inputLabel}>Country</Text>
          <TouchableOpacity style={styles.mockSelector} activeOpacity={1}>
            <Text style={styles.selectorText}>India</Text>
            <Text style={styles.arrowIcon}>▼</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.selectorGroup}>
          <Text style={styles.inputLabel}>City</Text>
          <TouchableOpacity style={styles.mockSelector} activeOpacity={1}>
            <Text style={styles.selectorText}>Mumbai </Text>
            <Text style={styles.arrowIcon}>▼</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          placeholder="Search logistics or products..."
          placeholderTextColor="#777"
          editable={false} 
          style={styles.searchField}
        />
      </View>
      </View>
      <Text style={styles.sectionTitle}>Export Services</Text>
      <FlatList
        data={services}
        renderItem={renderService}
        keyExtractor={item => item.id}
        numColumns={2}
        scrollEnabled={false}
      />

      <Text style={styles.sectionTitle}>Product Categories</Text>

      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={item => item.id}
        numColumns={2}
        scrollEnabled={false}
      />

      <Text style={styles.sectionTitle}>Featured Products</Text>

      <FlatList
        data={featuredProducts}
        renderItem={renderProduct}
        keyExtractor={item => item.id}
        scrollEnabled={false}
      />
    </ScrollView>
  );
};

export default HomeScreen;
