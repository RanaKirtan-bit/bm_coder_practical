import React, {useContext} from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import styles from './styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AuthContext} from '../../context/AuthContext';

const ProfileScreen = ({ navigation }: any) => {
  const {signOut} = useContext(AuthContext);

  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
  signOut();
 };

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody}>
        
        <View style={styles.profileCard}>
          <View style={styles.imageContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }} 
              style={styles.avatar} 
            />
            <TouchableOpacity style={styles.editIcon}>
              <Text style={styles.pencilText}>✏️</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.userName}>Kirtan Rana</Text>
          
          <View style={styles.verifiedTag}>
            <Text style={styles.verifiedText}>✓ Verified Importer</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Management</Text>
        <View style={styles.menuBox}>
          
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.leftRow}>
              <Text style={styles.itemText}>Edit Profile</Text>
            </View>
            <Text style={styles.rightArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.leftRow}>
              <Text style={styles.itemText}>Notification Settings</Text>
            </View>
            <Text style={styles.rightArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.leftRow}>
              <Text style={styles.itemText}>Saved Addresses</Text>
            </View>
            <Text style={styles.rightArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.leftRow}>
              <Text style={styles.itemText}>Security & Password</Text>
            </View>
            <Text style={styles.rightArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0 }]}>
            <View style={styles.leftRow}>
              <Text style={styles.itemText}>Help & Support</Text>
            </View>
            <Text style={styles.rightArrow}>›</Text>
          </TouchableOpacity>

        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
};

export default ProfileScreen;