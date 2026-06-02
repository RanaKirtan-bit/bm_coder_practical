import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, TextInput, Image,
} from 'react-native';

import styles from './styles';
import { agents } from '../../data/agents';

const ServiceListingScreen = ({ route, navigation }: any) => {
  const { serviceName } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchHeaderSection}>
        <Text style={styles.screenMainTitle}>{serviceName}</Text>
        
        <View style={styles.searchBarContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search agents by name or specialty..."
            placeholderTextColor="#999"
          />
        </View>
      </View>

      <FlatList
        data={agents}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listBodyContainer}
        renderItem={({ item }) => (
          <View style={styles.card}>
            
            <View style={styles.cardTopRow}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec' }} 
                style={styles.agentImage} 
              />
              
              <View style={styles.metaInfoBlock}>
                <Text style={styles.agentName}>{item.name}</Text>
                
                <View style={styles.tagBadge}>
                  <Text style={styles.tagBadgeText}>{item.service || 'Transport'}</Text>
                </View>
              </View>
            </View>

            <View style={styles.specificationsBlock}>
              <Text style={styles.specText}>{item.clearances}+ Clearances</Text>
              <Text style={styles.specText}> {item.port}</Text>
            </View>

            <View style={styles.cardActionsRow}>
              <TouchableOpacity
                style={styles.inquiryBtn}
                onPress={() => navigation.navigate('Inquiry', { agentName: item.name })}
              >
                <Text style={styles.inquiryBtnText}>Send Inquiry</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.phoneCallBtn}
                onPress={() => console.log('Calling...', item.phone)}
              >
                <Text style={styles.phoneIcon}>📞</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={styles.viewProfileLink}
              onPress={() => navigation.navigate('AgentProfile', { agent: item })}
            >
              <Text style={styles.viewProfileLinkText}>View Profile</Text>
            </TouchableOpacity>

          </View>
        )}
      />
    </View>
  );
};

export default ServiceListingScreen;