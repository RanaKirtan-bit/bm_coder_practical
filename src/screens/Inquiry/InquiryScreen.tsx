import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StatusBar } from 'react-native';
import styles from './styles';
import { dummyInquiries } from '../../data/inquiries';
import colors from '../../constants/colors';


const InquiryHistoryScreen = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState('All');
  const filteredInquiries = dummyInquiries.filter((item) => {
    if (activeTab === 'All') return true;
    return item.status === activeTab;
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F3EC" />

      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.headerPadding}>
        <Text style={styles.mainTitle}>Inquiry History</Text>
        <Text style={styles.subTitle}>
          Track and manage your agricultural commodity requests.
        </Text>
      </View>

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
          {['All', 'Pending', 'Reviewed', 'Responded'].map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.chip, activeTab === tab && styles.chipActive]}
            >
              <Text style={[styles.chipText, activeTab === tab && styles.chipTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody}>
        {filteredInquiries.map((item) => {

          return (
            <View key={item.id} style={styles.card}>
              <View style={styles.cardTop}>
                {item.isPlaceholder ? (
                  <View style={[styles.cardImage, styles.placeholderImage]}>
                    <Text style={styles.leafIcon}>{item.image}</Text>
                  </View>
                ) : (
                  <Image source={{ uri: item.image }} style={styles.cardImage} />
                )}

                <View style={styles.cardDetails}>
                  <Text style={styles.idText}>#{item.id}</Text>
                  <Text style={styles.productName}>{item.name}</Text>
                </View>

                <View style={styles.statusBadge}>
                  <Text style={{color: '#000'}}> ● {item.status} </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.cardBottom}>
                <Text style={styles.dateText}> {item.date}</Text>
                <TouchableOpacity style={styles.detailBtn}>
                  <Text style={styles.detailBtnText}>View Details →</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default InquiryHistoryScreen;