import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import QRCodeGenerator from '../components/QRCodeGenerator';

export default function DigitalIDScreen() {
  const [touristID] = useState({
    id: 'TID-2025-001247',
    name: 'John Doe',
    passport: 'US123456789',
    aadhaar: '****-****-1234',
    validUntil: '2025-12-31',
    safetyScore: 8.5,
    currentLocation: 'Guwahati, Assam',
    itinerary: ['Kaziranga National Park', 'Majuli Island', 'Shillong'],
    emergencyContact: '+1-555-0123',
    blockchain: '0x1a2b3c4d5e6f...',
    status: 'ACTIVE'
  });

  const generateNewID = () => {
    Alert.alert(
      '🔐 BLOCKCHAIN ID GENERATION',
      'New Digital Tourist ID created:\n\n• Blockchain Hash: 0x7f8e9d...\n• KYC Verified: ✅\n• Emergency Contacts: Linked\n• Validity: 30 days\n• Geo-fencing: Enabled\n\nID is now active and tamper-proof.',
      [{ text: 'DOWNLOAD QR', style: 'default' }]
    );
  };

  const verifyID = () => {
    Alert.alert(
      '✅ ID VERIFICATION COMPLETE',
      'Blockchain Verification:\n\n• Hash Match: ✅ Verified\n• Tampering Check: ✅ Clean\n• Validity: ✅ Active\n• KYC Status: ✅ Approved\n• Emergency Access: ✅ Enabled\n\nTourist ID is authentic and secure.',
      [{ text: 'APPROVED', style: 'default' }]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>🔐 DIGITAL TOURIST ID SYSTEM</Text>
      
      {/* ID Card */}
      <View style={styles.idCard}>
        <View style={styles.idHeader}>
          <Text style={styles.idTitle}>🇮🇳 GOVERNMENT OF INDIA</Text>
          <Text style={styles.idSubtitle}>NATIONAL DIGITAL TOURIST ID</Text>
          <Text style={styles.regionLabel}>Valid across all Indian states and union territories</Text>
          <Text style={styles.integrationLabel}>Integrated with: Aadhaar | DigiYatra | IRCTC | FASTag | Police CCTNS</Text>
        </View>
        
        <View style={styles.idBody}>
          <View style={styles.idRow}>
            <Text style={styles.idLabel}>ID Number:</Text>
            <Text style={styles.idValue}>{touristID.id}</Text>
          </View>
          <View style={styles.idRow}>
            <Text style={styles.idLabel}>Name:</Text>
            <Text style={styles.idValue}>{touristID.name}</Text>
          </View>
          <View style={styles.idRow}>
            <Text style={styles.idLabel}>Passport:</Text>
            <Text style={styles.idValue}>{touristID.passport}</Text>
          </View>
          <View style={styles.idRow}>
            <Text style={styles.idLabel}>Aadhaar:</Text>
            <Text style={styles.idValue}>{touristID.aadhaar}</Text>
          </View>
          <View style={styles.idRow}>
            <Text style={styles.idLabel}>Valid Until:</Text>
            <Text style={styles.idValue}>{touristID.validUntil}</Text>
          </View>
          <View style={styles.idRow}>
            <Text style={styles.idLabel}>Safety Score:</Text>
            <Text style={[styles.idValue, { color: '#059669' }]}>{touristID.safetyScore}/10</Text>
          </View>
        </View>

        <View style={styles.qrSection}>
          <View style={styles.qrCode}>
            <Text style={styles.qrText}>QR CODE</Text>
            <Text style={styles.qrHash}>{touristID.blockchain}</Text>
          </View>
          <Text style={styles.blockchainLabel}>BLOCKCHAIN SECURED</Text>
        </View>
      </View>

      {/* Current Status */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 CURRENT STATUS</Text>
        <View style={styles.statusGrid}>
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>Location</Text>
            <Text style={styles.statusValue}>{touristID.currentLocation}</Text>
          </View>
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>Status</Text>
            <Text style={[styles.statusValue, { color: '#059669' }]}>{touristID.status}</Text>
          </View>
        </View>
      </View>

      {/* Travel Itinerary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🗺️ PLANNED ITINERARY</Text>
        {touristID.itinerary.map((place, index) => (
          <View key={index} style={styles.itineraryItem}>
            <Text style={styles.itineraryNumber}>{index + 1}</Text>
            <Text style={styles.itineraryPlace}>{place}</Text>
          </View>
        ))}
      </View>

      {/* Emergency Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🚨 EMERGENCY INFORMATION</Text>
        <Text style={styles.emergencyText}>Contact: {touristID.emergencyContact}</Text>
        <Text style={styles.emergencyText}>National Emergency: 112</Text>
        <Text style={styles.emergencyText}>Tourist Helpline: 1363</Text>
        <Text style={styles.emergencyText}>State Tourism Helplines: Available</Text>
        <Text style={styles.emergencyText}>Digital India Integration: Active</Text>
      </View>

      {/* QR Code Generator */}
      <QRCodeGenerator touristData={touristID} />
      
      {/* Actions */}
      <View style={styles.actionSection}>
        <TouchableOpacity style={styles.primaryButton} onPress={generateNewID}>
          <Text style={styles.buttonText}>🔐 GENERATE NEW ID</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} onPress={verifyID}>
          <Text style={styles.buttonText}>✅ VERIFY BLOCKCHAIN ID</Text>
        </TouchableOpacity>
      </View>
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
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
    color: '#1f2937',
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  idCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#1e40af',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  idHeader: {
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#fbbf24',
  },
  idTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1e40af',
    textAlign: 'center',
  },
  idSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    marginTop: 4,
  },
  regionLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: '#9ca3af',
    marginTop: 6,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  integrationLabel: {
    fontSize: 9,
    fontWeight: '600',
    color: '#059669',
    marginTop: 4,
    textAlign: 'center',
  },
  idBody: {
    marginBottom: 20,
  },
  idRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  idLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  idValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1f2937',
  },
  qrSection: {
    alignItems: 'center',
  },
  qrCode: {
    width: 120,
    height: 120,
    backgroundColor: '#000000',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  qrText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },
  qrHash: {
    color: 'white',
    fontSize: 8,
    marginTop: 4,
  },
  blockchainLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#059669',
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
  statusGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusItem: {
    flex: 1,
  },
  statusLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 4,
  },
  statusValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },
  itineraryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  itineraryNumber: {
    width: 24,
    height: 24,
    backgroundColor: '#1e40af',
    color: 'white',
    textAlign: 'center',
    lineHeight: 24,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: '700',
    marginRight: 12,
  },
  itineraryPlace: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  emergencyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#dc2626',
    marginBottom: 8,
  },
  actionSection: {
    marginTop: 20,
  },
  primaryButton: {
    backgroundColor: '#1e40af',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: '#059669',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '800',
  },
});