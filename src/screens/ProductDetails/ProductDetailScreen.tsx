import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image, StatusBar,
} from 'react-native';
import styles from './styles';

const ProductDetailScreen = ({ route, navigation }: any) => {
  const product = route?.params?.product || '';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F3EC" />

      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody}>
        
        <View style={styles.imageCard}>
          <Image source={{ uri: product.image }} style={styles.img} />
          <View style={styles.verifiedTag}>
            <Text style={styles.verifiedText}> {product.gradeBadge || 'Grade A1 Verified'}</Text>
          </View>
        </View>

        <Text style={styles.mainTitle}>{product.name}</Text>
        <Text style={styles.subTitle}> {product.subName}</Text>

        <Text style={styles.sectionHeading}>Technical Specifications</Text>
        <View style={styles.grid}>
          <View style={styles.gridBox}>
            <Text style={styles.icon}></Text>
            <Text style={styles.label}>ORIGIN</Text>
            <Text style={styles.value}>{product.specs?.origin}</Text>
          </View>

          <View style={styles.gridBox}>
            <Text style={styles.icon}></Text>
            <Text style={styles.label}>CURCUMIN</Text>
            <Text style={styles.value}>{product.specs?.curcumin}</Text>
          </View>

          <View style={styles.gridBox}>
            <Text style={styles.icon}></Text>
            <Text style={styles.label}>MOISTURE</Text>
            <Text style={styles.value}>{product.specs?.moisture}</Text>
          </View>

          <View style={styles.gridBox}>
            <Text style={styles.icon}></Text>
            <Text style={styles.label}>GRADE</Text>
            <Text style={styles.value}>{product.specs?.grade}</Text>
          </View>
        </View>

        <Text style={styles.sectionHeading}>Product Overview</Text>
        <View style={styles.overviewBox}>
          <Text style={styles.bodyText}>{product.overview}</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.submitBtn}
          onPress={() => navigation.navigate('SendInquiry', { agentName: product.name })}
        >
          <Text style={styles.submitBtnText}> Send Inquiry</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProductDetailScreen;