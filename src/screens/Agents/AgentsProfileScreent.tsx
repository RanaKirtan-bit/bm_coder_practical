import React from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StatusBar,
} from 'react-native';

import styles from './styles';

const AgentProfileScreen = ({ route, navigation }: any) => {
  const { agent } = route.params;

  return (
    <View style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#034b0d" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>

          <View style={styles.heroCenter}>
            <Text style={styles.heroEmoji}></Text>
          </View>

          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>AGENT</Text>
          </View>

          <View style={styles.heroTags}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{agent.service}</Text>
            </View>
            <View style={styles.tag}>
              <Text style={styles.tagText}> {agent.port}</Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          <Text style={styles.name}>{agent.name}</Text>

          <TouchableOpacity
            style={styles.inquiryBtn}
            onPress={() =>
              navigation.navigate('Inquiry', {
                agentName: agent.name,
              })
            }
          >
            <Text style={styles.inquiryBtnText}>Send Inquiry</Text>
          </TouchableOpacity>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>AGENT DETAILS</Text>

            <View style={styles.row}>
              <Text style={styles.label}>Service</Text>
              <Text style={styles.value}>{agent.service}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Port</Text>
              <Text style={styles.value}>{agent.port}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Clearances</Text>
              <Text style={styles.value}>{agent.clearances}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Experience</Text>
              <Text style={styles.value}>{agent.experience}</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Contact</Text>

            <View style={styles.row}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>{agent.email}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Phone</Text>
              <Text style={styles.value}>{agent.phone}</Text>
            </View>

          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default AgentProfileScreen;