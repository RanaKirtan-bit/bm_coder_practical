import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StatusBar, Modal, FlatList } from 'react-native';
import styles from './styles';

const SendInquiryScreen = ({ navigation }: any) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Spices');
  const [selectedCountry, setSelectedCountry] = useState('Select Country');
  const [categoryModalVisible, setCategoryModalVisible] = useState(false);
  const [countryModalVisible, setCountryModalVisible] = useState(false);
  const categoryOptions = ['Spices', 'Grains', 'Pulses'];
  const countryOptions = ['India', 'United Arab Emirates', 'Saudi Arabia', 'United States'];

  if (!isSubmitted) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Send Inquiry</Text>
          <View style={{ width: 50 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollBody}>
          <Text style={styles.sectionTitle}>Product Details</Text>
          
          <Text style={styles.label}>Product Name</Text>
          <View style={styles.disabledInput}>
            <Text style={styles.disabledText}>Premium Black Pepper (500GL)</Text>
          </View>

          <Text style={styles.label}>Category</Text>
          <TouchableOpacity style={styles.inputRow} onPress={() => setCategoryModalVisible(true)}>
            <Text style={styles.inputText}>{selectedCategory}</Text>
            <Text style={styles.arrow}>▼</Text>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}> Logistics & Requirements</Text>

          <Text style={styles.label}>Required Quantity (MT)</Text>
          <TextInput placeholder="e.g. 25" style={styles.input} keyboardType="numeric" />

          <Text style={styles.label}>Target Price (per MT)</Text>
          <TextInput placeholder="e.g. 1200" style={styles.input} keyboardType="numeric" />
          
          <Text style={styles.label}>Origin Port (Optional)</Text>
          <TextInput placeholder="e.g. Mubai, Kandla" style={styles.input} />
          
          <Text style={styles.label}>Destination Country </Text>
          <TextInput placeholder = "Destination Country" style={styles.input} />

          <Text style={styles.label}>Destination Port (Optional)</Text>
          <TextInput placeholder="e.g. Mubai, Kandla" style={styles.input} />
          
          <Text style={styles.label}>Message &  Instructions</Text>
          <TextInput 
            placeholder="Write your requirements here..." 
            multiline 
            style={[styles.input, { height: 80, textAlignVertical: 'top' }]} 
          />

          <TouchableOpacity style={styles.submitButton} onPress={() => setIsSubmitted(true)}>
            <Text style={styles.submitButtonText}>Submit Inquiry</Text>
          </TouchableOpacity>
        </ScrollView>

        <Modal visible={categoryModalVisible} transparent={true} animationType="fade">
          <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setCategoryModalVisible(false)}>
            <View style={styles.dropdownMenu}>
              <FlatList
                data={categoryOptions}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity 
                    style={styles.dropdownOption} 
                    onPress={() => {
                      setSelectedCategory(item);
                      setCategoryModalVisible(false);
                    }}
                  >
                    <Text style={styles.optionText}>{item}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          </TouchableOpacity>
        </Modal>

        <Modal visible={countryModalVisible} transparent={true} animationType="fade">
          <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setCountryModalVisible(false)}>
            <View style={styles.dropdownMenu}>
              <FlatList
                data={countryOptions}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity 
                    style={styles.dropdownOption} 
                    onPress={() => {
                      setSelectedCountry(item);
                      setCountryModalVisible(false);
                    }}
                  >
                    <Text style={styles.optionText}>{item}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          </TouchableOpacity>
        </Modal>

      </View>
    );
  }
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.successBody}>
        <Text style={styles.brand}>MHA EXPORT</Text>

        <View style={styles.successIconBox}>
          <Text style={styles.checkMark}>✓</Text>
        </View>

        <Text style={styles.successTitle}>Inquiry Submitted!</Text>
        <Text style={styles.successMsg}>
          Your inquiry Your inquiry for Premium Arabica Coffee Beans (Bulk) has been securely sent to our verified agents.
        </Text>

        <View style={styles.refBox}>
          <Text style={styles.refLabel}>REFERENCE ID</Text>
          <Text style={styles.refValue}>#REF-88291</Text>
        </View>

        <Text style={styles.stepsTitle}>Next Steps</Text>
        
        <View style={styles.stepRow}>
          <Text style={styles.stepNumber}>1.</Text>
          <View style={styles.stepContent}>
            <Text style={styles.stepTextHeader}>Agents review request.</Text>
            <Text style={styles.stepTextDescription}>
              Verified suppliers in the MHA network will evaluate your specific requirements.
            </Text>
          </View>
        </View>

        <View style={styles.stepRow}>
          <Text style={styles.stepNumber}>2.</Text>
          <View style={styles.stepContent}>
            <Text style={styles.stepTextHeader}>Receive notification for quotes.</Text>
            <Text style={styles.stepTextDescription}>
              You will be alerted via email and push notification when initial pricing is ready.
            </Text>
          </View>
        </View>

        <View style={styles.stepRow}>
          <Text style={styles.stepNumber}>3.</Text>
          <View style={styles.stepContent}>
            <Text style={styles.stepTextHeader}>Track status History.</Text>
            <Text style={styles.stepTextDescription}>
              Monitor the progress of all ongoing inquiries from your central dashboard.
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={() => setIsSubmitted(false)}>
          <Text style={styles.submitButtonText}>Track Inquiry</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backHomeButton} onPress={() => {navigation.navigate('Home')}}>
          <Text style={styles.backHomeButtonText}>Go to Dashboard</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default SendInquiryScreen;