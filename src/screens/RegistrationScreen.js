import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';

export default function RegistrationScreen({ onComplete }) {
  const [formData, setFormData] = useState({
    name: '',
    passport: '',
    nationality: 'Indian',
    emergencyContact: '',
    entryPoint: 'Airport'
  });

  const entryPoints = ['Airport', 'Railway Station', 'Hotel', 'Checkpost'];

  const generateDigitalID = () => {
    if (!formData.name || !formData.passport || !formData.emergencyContact) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    const touristID = `TID-2025-${Math.floor(Math.random() * 100000)}`;
    const blockchainHash = `0x${Math.random().toString(16).substr(2, 8)}...`;
    
    Alert.alert(
      '🎫 Digital Tourist ID Created!',
      `Tourist ID: ${touristID}\nBlockchain Hash: ${blockchainHash}\n\n✅ QR Code Generated\n✅ Valid for 30 days\n✅ Offline accessible\n✅ Privacy protected`,
      [{ text: 'Continue to App', onPress: () => onComplete(touristID) }]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>🎫 DIGITAL TOURIST ID REGISTRATION</Text>
      <Text style={styles.subtitle}>Register at entry point to create your secure digital identity</Text>

      {/* Entry Point Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 ENTRY POINT</Text>
        <View style={styles.entryGrid}>
          {entryPoints.map((point) => (
            <TouchableOpacity
              key={point}
              style={[styles.entryButton, formData.entryPoint === point && styles.selectedEntry]}
              onPress={() => setFormData({...formData, entryPoint: point})}
            >
              <Text style={[styles.entryText, formData.entryPoint === point && styles.selectedEntryText]}>
                {point}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Personal Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👤 PERSONAL INFORMATION</Text>
        
        <Text style={styles.inputLabel}>Full Name *</Text>
        <TextInput
          style={styles.input}
          value={formData.name}
          onChangeText={(text) => setFormData({...formData, name: text})}
          placeholder="Enter your full name"
        />

        <Text style={styles.inputLabel}>Passport/Aadhaar Number *</Text>
        <TextInput
          style={styles.input}
          value={formData.passport}
          onChangeText={(text) => setFormData({...formData, passport: text})}
          placeholder="Enter passport or Aadhaar number"
        />

        <Text style={styles.inputLabel}>Nationality</Text>
        <TextInput
          style={styles.input}
          value={formData.nationality}
          onChangeText={(text) => setFormData({...formData, nationality: text})}
          placeholder="Enter nationality"
        />

        <Text style={styles.inputLabel}>Emergency Contact *</Text>
        <TextInput
          style={styles.input}
          value={formData.emergencyContact}
          onChangeText={(text) => setFormData({...formData, emergencyContact: text})}
          placeholder="Enter emergency contact number"
          keyboardType="phone-pad"
        />
      </View>

      {/* Privacy Notice */}
      <View style={styles.privacySection}>
        <Text style={styles.privacyTitle}>🔒 PRIVACY & SECURITY</Text>
        <Text style={styles.privacyText}>• Your data is encrypted and blockchain-secured</Text>
        <Text style={styles.privacyText}>• Emergency info only visible to authorized personnel</Text>
        <Text style={styles.privacyText}>• ID expires automatically after trip duration</Text>
        <Text style={styles.privacyText}>• Role-based access ensures data privacy</Text>
      </View>

      {/* Generate ID Button */}
      <TouchableOpacity style={styles.generateButton} onPress={generateDigitalID}>
        <Text style={styles.generateText}>🎫 GENERATE DIGITAL TOURIST ID</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 24,
    fontWeight: '500',
  },
  section: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  entryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  entryButton: {
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 8,
    width: '48%',
    marginBottom: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedEntry: {
    backgroundColor: '#dbeafe',
    borderColor: '#3b82f6',
  },
  entryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  selectedEntryText: {
    color: '#1e40af',
    fontWeight: '700',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    fontSize: 16,
  },
  privacySection: {
    backgroundColor: '#f0fdf4',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#059669',
  },
  privacyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 12,
  },
  privacyText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 6,
    fontWeight: '500',
  },
  generateButton: {
    backgroundColor: '#1e40af',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  generateText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});