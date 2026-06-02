import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styles from './styles';

type Props = {
  item: any;
  onPress: () => void;
  onInquire?: () => void;
};

const ProductCard = ({ item, onPress, onInquire }: Props) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: item.image }}
          style={styles.image}
        />

        {item.isFeatured && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>FEATURED</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        
        <View style={styles.topRow}>
          <Text style={styles.name}>{item.name}</Text>
        </View>

        <Text style={styles.desc} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.bottomRow}>
          <View>
            <Text style={styles.price}>{item.price}</Text>
            <Text style={styles.unit}>{item.unit || 'per MT'}</Text>
          </View>

          <TouchableOpacity
            style={styles.btn}
            onPress={onInquire}
          >
            <Text style={styles.btnText}>Inquire</Text>
          </TouchableOpacity>
        </View>

      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;