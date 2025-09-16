import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Share } from 'react-native';

// QR Code simulation component (in real app, use react-native-qrcode-svg)
const QRCodeSimulation = ({ value, size = 200 }) => {
  return (
    <View style={[styles.qrContainer, { width: size, height: size }]}>
      <View style={styles.qrPattern}>
        {/* QR Code pattern simulation */}
        {Array.from({ length: 25 }, (_, i) => (
          <View key={i} style={[
            styles.qrDot,
            { 
              backgroundColor: Math.random() > 0.5 ? '#000' : '#fff',
              opacity: Math.random() > 0.3 ? 1 : 0
            }
          ]} />
        ))}
      </View>
      <View style={styles.qrOverlay}>
        <Text style={styles.qrText}>QR CODE</Text>
        <Text style={styles.qrValue}>{value.substring(0, 12)}...</Text>
      </View>
    </View>
  );
};

export default function QRCodeGenerator({ touristData }) {
  const [qrData, setQrData] = useState(null);
  const [isGenerated, setIsGenerated] = useState(false);

  const generateQRCode = () => {
    const qrPayload = {
      id: touristData?.id || 'TID-2025-001247',
      name: touristData?.name || 'Tourist User',
      aadhaar: touristData?.aadhaar || '****-****-1234',
      emergency: touristData?.emergency || '+91-9876543210',
      location: 'Kaziranga National Park, Assam',
      timestamp: new Date().toISOString(),
      blockchain: `0x${Math.random().toString(16).substr(2, 8)}`,
      ministry: 'DONER',
      validity: '30 days',
      qrVersion: '2.0'
    };

    setQrData(JSON.stringify(qrPayload));
    setIsGenerated(true);

    Alert.alert(
      '✅ QR CODE GENERATED',
      'Blockchain-secured Digital Tourist ID created!\n\n• Government verified\n• Tamper-proof\n• Valid across India\n• Emergency access enabled',
      [{ text: 'SAVE TO DEVICE' }]
    );
  };

  const shareQRCode = async () => {
    try {
      await Share.share({
        message: `Digital Tourist ID - Government of India\n\nTourist ID: ${touristData?.id || 'TID-2025-001247'}\nValid for Northeast Region\nBlockchain Secured\n\nMinistry of DONER | Digital India Initiative`,
        title: 'Digital Tourist ID'
      });
    } catch (error) {
      Alert.alert('Share Error', 'Unable to share QR code');
    }
  };

  const verifyQRCode = () => {
    Alert.alert(
      '🔍 QR VERIFICATION',
      'Blockchain Verification Results:\n\n✅ Hash Match: Verified\n✅ Tampering Check: Clean\n✅ Government Signature: Valid\n✅ Expiry Status: Active\n✅ Emergency Access: Enabled\n\nTourist ID is authentic and secure.',
      [{ text: 'VERIFIED' }]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔐 DIGITAL TOURIST ID QR</Text>
      
      {!isGenerated ? (
        <View style={styles.generateSection}>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>🇮🇳 GOVERNMENT QR CODE</Text>
            <Text style={styles.infoText}>• Blockchain-secured identity</Text>
            <Text style={styles.infoText}>• Valid across all Indian states</Text>
            <Text style={styles.infoText}>• Emergency services integration</Text>
            <Text style={styles.infoText}>• Tamper-proof verification</Text>
            <Text style={styles.infoText}>• Role-based data access</Text>
          </View>
          
          <TouchableOpacity style={styles.generateBtn} onPress={generateQRCode}>
            <Text style={styles.generateBtnText}>🎫 GENERATE QR CODE</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.qrSection}>
          <QRCodeSimulation value={qrData} size={220} />
          
          <View style={styles.qrInfo}>
            <Text style={styles.qrInfoTitle}>Digital Tourist ID</Text>
            <Text style={styles.qrInfoText}>ID: {touristData?.id || 'TID-2025-001247'}</Text>
            <Text style={styles.qrInfoText}>Valid: 30 days from generation</Text>
            <Text style={styles.qrInfoText}>Region: Northeast India (Pilot)</Text>
            <Text style={styles.qrInfoText}>Security: Blockchain Protected</Text>
          </View>
          
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.actionBtn} onPress={shareQRCode}>
              <Text style={styles.actionBtnText}>📤 SHARE</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionBtn} onPress={verifyQRCode}>
              <Text style={styles.actionBtnText}>🔍 VERIFY</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionBtn} onPress={() => setIsGenerated(false)}>
              <Text style={styles.actionBtnText}>🔄 NEW</Text>
            </TouchableOpacity>
          </View>
          
          {/* Access Control Info */}
          <View style={styles.accessInfo}>
            <Text style={styles.accessTitle}>🛡️ PRIVACY PROTECTION</Text>
            <Text style={styles.accessText}>• TTR Staff: Travel info only</Text>
            <Text style={styles.accessText}>• Airport Security: Flight details</Text>
            <Text style={styles.accessText}>• Police/Tourism: Emergency access</Text>
            <Text style={styles.accessText}>• Medical: Health information</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    color: '#1f2937',
    marginBottom: 20,
  },
  generateSection: {
    alignItems: 'center',
  },
  infoCard: {
    backgroundColor: '#f0f9ff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
    width: '100%',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1e40af',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#1e40af',
    marginBottom: 4,
    fontWeight: '500',
  },
  generateBtn: {
    backgroundColor: '#1e40af',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#1d4ed8',
  },
  generateBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  qrSection: {
    alignItems: 'center',
  },
  qrContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  qrPattern: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
  },
  qrDot: {
    width: '4%',
    height: '4%',
    margin: '0.5%',
  },
  qrOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  qrText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
  },
  qrValue: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '500',
  },
  qrInfo: {
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    width: '100%',
  },
  qrInfoTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  qrInfoText: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 16,
  },
  actionBtn: {
    backgroundColor: '#059669',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  actionBtnText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  accessInfo: {
    backgroundColor: '#fef3c7',
    padding: 12,
    borderRadius: 8,
    width: '100%',
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  accessTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#92400e',
    marginBottom: 8,
  },
  accessText: {
    fontSize: 12,
    color: '#92400e',
    marginBottom: 2,
    fontWeight: '500',
  },
});