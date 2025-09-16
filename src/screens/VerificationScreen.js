import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function VerificationScreen() {
  const [scannerType, setScannerType] = useState('TTR');
  
  const scannerTypes = [
    { id: 'TTR', name: 'Train TTR', icon: '🚂', access: 'ID + Ticket Info' },
    { id: 'Airport', name: 'Airport Security', icon: '✈️', access: 'ID + Flight Info' },
    { id: 'Toll', name: 'Toll Gate', icon: '🛣️', access: 'ID + Vehicle Info' },
    { id: 'Police', name: 'Police/Tourism', icon: '👮', access: 'Full Emergency Access' }
  ];

  const mockTouristData = {
    id: 'TID-2025-001247',
    name: 'John Doe',
    passport: 'US123456789',
    nationality: 'American',
    emergencyContact: '+1-555-0123',
    flightInfo: 'AI-101, Seat 12A',
    trainInfo: 'Rajdhani Express, Coach B2',
    vehicleInfo: 'Rental Car - MH12AB1234',
    alertHistory: '2 geofence alerts, 0 panic alerts'
  };

  const getVisibleData = (type) => {
    const baseData = {
      id: mockTouristData.id,
      name: mockTouristData.name,
      nationality: mockTouristData.nationality
    };

    switch (type) {
      case 'TTR':
        return { ...baseData, trainInfo: mockTouristData.trainInfo };
      case 'Airport':
        return { ...baseData, flightInfo: mockTouristData.flightInfo };
      case 'Toll':
        return { ...baseData, vehicleInfo: mockTouristData.vehicleInfo };
      case 'Police':
        return mockTouristData; // Full access
      default:
        return baseData;
    }
  };

  const simulateQRScan = () => {
    const visibleData = getVisibleData(scannerType);
    const scanner = scannerTypes.find(s => s.id === scannerType);
    
    let alertMessage = `QR SCAN SUCCESSFUL\n\nScanner: ${scanner.name}\nAccess Level: ${scanner.access}\n\n`;
    
    Object.entries(visibleData).forEach(([key, value]) => {
      if (value) {
        const label = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
        alertMessage += `${label}: ${value}\n`;
      }
    });

    if (scannerType !== 'Police') {
      alertMessage += '\n🔒 Emergency contacts hidden (privacy protected)';
    }

    Alert.alert('✅ QR VERIFICATION', alertMessage);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>🔍 QR VERIFICATION SYSTEM</Text>
      <Text style={styles.subtitle}>Role-based access ensures data privacy</Text>

      {/* Scanner Type Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📱 SELECT SCANNER TYPE</Text>
        {scannerTypes.map((scanner) => (
          <TouchableOpacity
            key={scanner.id}
            style={[styles.scannerButton, scannerType === scanner.id && styles.selectedScanner]}
            onPress={() => setScannerType(scanner.id)}
          >
            <Text style={styles.scannerIcon}>{scanner.icon}</Text>
            <View style={styles.scannerInfo}>
              <Text style={styles.scannerName}>{scanner.name}</Text>
              <Text style={styles.scannerAccess}>Access: {scanner.access}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* QR Scan Simulation */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📷 QR SCAN SIMULATION</Text>
        <View style={styles.qrPreview}>
          <Text style={styles.qrText}>QR CODE</Text>
          <Text style={styles.qrId}>TID-2025-001247</Text>
        </View>
        
        <TouchableOpacity style={styles.scanButton} onPress={simulateQRScan}>
          <Text style={styles.scanText}>🔍 SCAN QR CODE</Text>
        </TouchableOpacity>
      </View>

      {/* Access Control Info */}
      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>🛡️ PRIVACY PROTECTION</Text>
        <Text style={styles.infoText}>• TTR Staff: See only travel ticket information</Text>
        <Text style={styles.infoText}>• Airport Security: See only flight details</Text>
        <Text style={styles.infoText}>• Toll Gates: See only vehicle information</Text>
        <Text style={styles.infoText}>• Police/Tourism: Full emergency access when needed</Text>
        <Text style={styles.infoText}>• Emergency contacts protected by role-based access</Text>
      </View>

      {/* Integration Status */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔗 SYSTEM INTEGRATIONS</Text>
        <View style={styles.integrationItem}>
          <Text style={styles.integrationName}>🚂 IRCTC Railways</Text>
          <Text style={styles.integrationStatus}>ACTIVE</Text>
        </View>
        <View style={styles.integrationItem}>
          <Text style={styles.integrationName}>✈️ DigiYatra Airports</Text>
          <Text style={styles.integrationStatus}>ACTIVE</Text>
        </View>
        <View style={styles.integrationItem}>
          <Text style={styles.integrationName}>🛣️ FASTag Tolls</Text>
          <Text style={styles.integrationStatus}>TESTING</Text>
        </View>
        <View style={styles.integrationItem}>
          <Text style={styles.integrationName}>👮 Police CCTNS</Text>
          <Text style={styles.integrationStatus}>ACTIVE</Text>
        </View>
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
  scannerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#f9fafb',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedScanner: {
    backgroundColor: '#dbeafe',
    borderColor: '#3b82f6',
  },
  scannerIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  scannerInfo: {
    flex: 1,
  },
  scannerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 4,
  },
  scannerAccess: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  qrPreview: {
    backgroundColor: '#000000',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  qrText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  qrId: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
  scanButton: {
    backgroundColor: '#059669',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  scanText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '800',
  },
  infoSection: {
    backgroundColor: '#fef3c7',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 6,
    fontWeight: '500',
  },
  integrationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  integrationName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  integrationStatus: {
    fontSize: 12,
    fontWeight: '700',
    color: '#059669',
  },
});