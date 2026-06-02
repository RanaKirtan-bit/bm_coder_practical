import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StatusBar, Image,
} from 'react-native';
import styles from './styles';
import { products } from '../../data/products';

const MarketPlaceScreen = ({ navigation, route }: any) => {
  const categoryName = route?.params?.categoryName ?? null;

  const filteredProducts = categoryName ? products.filter(item => item.category === categoryName) : products;

  return (
    <View style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAF8F0" />

      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>{categoryName}</Text>
        <Text style={styles.headerSub}>
          Premium grade agricultural spices sourced directly from trusted cultivators. Available in bulk quantities for global export.
        </Text>
        
        <View style={styles.filterActionRow}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>≡ Filter</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>≡ Sort By</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {filteredProducts.map((product) => (
          <TouchableOpacity
            key={product.id}
            style={styles.productCard}
            activeOpacity={0.9}
            onPress={() =>
              navigation.navigate('ProductDetail', { product })
            }
          >
            <View style={styles.imageWrapper}>
              <Image 
                source={{ uri: product.image || 'https://via.placeholder.com/300' }} 
                style={styles.productImage} 
                resizeMode="cover"
              />
              {product.isFeatured && (
                <View style={styles.featuredBadge}>
                  <Text style={styles.featuredBadgeText}>FEATURED</Text>
                </View>
              )}
            </View>

            <View style={styles.productDetailsContainer}>
              <View style={styles.titleRow}>
                <Text style={styles.productName}>{product.name || 'Black Pepper'}</Text>
                <TouchableOpacity style={styles.bookmarkButton}>
                  <Text style={styles.bookmarkIcon}></Text>
                </TouchableOpacity>
              </View>

              <View style={styles.tagWrapperRow}>
                <View style={styles.metaTag}>
                  <Text style={styles.metaTextText}>{product.grade || 'Grade A1'}</Text>
                </View>
                <View style={styles.metaTag}>
                  <Text style={styles.metaTextText}> {product.location || 'Kerala, IN'}</Text>
                </View>
              </View>

              <Text style={styles.productDescription} numberOfLines={2}>
                {product.description || 'High piperine content black pepper, sun-dried and machine cleaned. Ideal for culinary and...'}
              </Text>

              <View style={styles.dividerLine} />

              <View style={styles.pricingActionRow}>
                <View style={styles.priceContainer}>
                  <Text style={styles.priceLabel}>Est. Price / MT</Text>
                  <Text style={styles.priceValue}>{product.price || '$4,200.00'}</Text>
                </View>

                <TouchableOpacity
                  style={styles.inquirySubmitButton}
                  onPress={() =>
                    navigation.navigate('SendInquiry', {
                      agentName: product.name,
                    })
                  }
                >
                  <Text style={styles.inquirySubmitButtonText}>Inquire →</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default MarketPlaceScreen;