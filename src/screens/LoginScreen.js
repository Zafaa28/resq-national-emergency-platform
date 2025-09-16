import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, TextInput } from 'react-native';

export default function LoginScreen({ onLogin }) {
  const [authMethod, setAuthMethod] = useState('SELECT'); // SELECT, AADHAAR, BIOMETRIC, OTP
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleAadhaarAuth = () => {
    if (aadhaarNumber.length !== 12) {
      Alert.alert('Invalid Aadhaar', 'Please enter a valid 12-digit Aadhaar number');
      return;
    }
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setAuthMethod('OTP');
      Alert.alert('OTP Sent', 'Verification code sent to registered mobile number');
    }, 2000);
  };

  const handleOTPVerify = (userType) => {
    if (otpCode.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the 6-digit verification code');
      return;
    }
    Alert.alert(
      '✅ AUTHENTICATION SUCCESSFUL',
      `Aadhaar Verified: ${aadhaarNumber}\nKYC Status: Approved\nDigital India Integration: Active`,
      [{ text: 'PROCEED', onPress: () => onLogin(userType) }]
    );
  };

  const handleBiometricAuth = (userType) => {
    Alert.alert(
      '👆 BIOMETRIC AUTHENTICATION',
      'Fingerprint/Face ID verification successful\n\nAadhaar: ****-****-1234\nKYC: Verified\nSecurity Level: High',
      [{ text: 'AUTHENTICATED', onPress: () => onLogin(userType) }]
    );
  };

  if (authMethod === 'AADHAAR') {
    return (
      <View style={styles.container}>
        <View style={styles.authHeader}>
          <Text style={styles.title}>🇮🇳 AADHAAR AUTHENTICATION</Text>
          <Text style={styles.subtitle}>Secure Government Identity Verification</Text>
        </View>
        
        <View style={styles.authForm}>
          <Text style={styles.inputLabel}>Aadhaar Number</Text>
          <TextInput
            style={styles.input}
            value={aadhaarNumber}
            onChangeText={setAadhaarNumber}
            placeholder="Enter 12-digit Aadhaar number"
            keyboardType="numeric"
            maxLength={12}
          />
          
          <TouchableOpacity 
            style={[styles.authButton, { opacity: isVerifying ? 0.6 : 1 }]} 
            onPress={handleAadhaarAuth}
            disabled={isVerifying}
          >
            <Text style={styles.authButtonText}>
              {isVerifying ? '🔄 VERIFYING...' : '🔐 VERIFY AADHAAR'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.backButton} onPress={() => setAuthMethod('SELECT')}>
            <Text style={styles.backText}>← Back to Login Options</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (authMethod === 'OTP') {
    return (
      <View style={styles.container}>
        <View style={styles.authHeader}>
          <Text style={styles.title}>📱 OTP VERIFICATION</Text>
          <Text style={styles.subtitle}>Enter code sent to your registered mobile</Text>
        </View>
        
        <View style={styles.authForm}>
          <Text style={styles.inputLabel}>Verification Code</Text>
          <TextInput
            style={styles.input}
            value={otpCode}
            onChangeText={setOtpCode}
            placeholder="Enter 6-digit OTP"
            keyboardType="numeric"
            maxLength={6}
          />
          
          <View style={styles.userTypeSelection}>
            <TouchableOpacity 
              style={styles.typeButton} 
              onPress={() => handleOTPVerify('tourist')}
            >
              <Text style={styles.typeButtonText}>🎒 CONTINUE AS TOURIST</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.typeButton} 
              onPress={() => handleOTPVerify('authority')}
            >
              <Text style={styles.typeButtonText}>🏛️ CONTINUE AS AUTHORITY</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity style={styles.backButton} onPress={() => setAuthMethod('AADHAAR')}>
            <Text style={styles.backText}>← Back to Aadhaar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🇮🇳 ResQ PLATFORM</Text>
        <Text style={styles.subtitle}>NORTHEAST EMERGENCY RESPONSE SYSTEM</Text>
        <Text style={styles.description}>Secure Digital India Authentication</Text>
      </View>

      <View style={styles.loginSection}>
        <Text style={styles.loginTitle}>🔐 AUTHENTICATION METHODS</Text>
        
        <TouchableOpacity 
          style={styles.authMethodButton} 
          onPress={() => setAuthMethod('AADHAAR')}
        >
          <Text style={styles.buttonIcon}>🆔</Text>
          <View style={styles.buttonContent}>
            <Text style={styles.buttonTitle}>AADHAAR LOGIN</Text>
            <Text style={styles.buttonDesc}>Government verified identity with OTP</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.authMethodButton} 
          onPress={() => handleBiometricAuth('tourist')}
        >
          <Text style={styles.buttonIcon}>👆</Text>
          <View style={styles.buttonContent}>
            <Text style={styles.buttonTitle}>BIOMETRIC LOGIN</Text>
            <Text style={styles.buttonDesc}>Fingerprint/Face ID authentication</Text>
          </View>
        </TouchableOpacity>
        
        <View style={styles.quickAccess}>
          <Text style={styles.quickTitle}>Quick Access (Demo)</Text>
          <View style={styles.quickButtons}>
            <TouchableOpacity 
              style={styles.quickBtn} 
              onPress={() => onLogin('tourist')}
            >
              <Text style={styles.quickText}>🎒 Tourist</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickBtn} 
              onPress={() => onLogin('authority')}
            >
              <Text style={styles.quickText}>🏛️ Authority</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Digital India | Aadhaar Verified | Blockchain Secured</Text>
        <Text style={styles.version}>Smart India Hackathon 2025</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  authHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1e40af',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    fontWeight: '500',
  },
  loginSection: {
    marginBottom: 40,
  },
  loginTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 30,
  },
  authMethodButton: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#3b82f6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  buttonContent: {
    flex: 1,
  },
  buttonTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 4,
  },
  buttonDesc: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  authForm: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    fontSize: 16,
    marginBottom: 20,
  },
  authButton: {
    backgroundColor: '#1e40af',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  authButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  userTypeSelection: {
    marginBottom: 16,
  },
  typeButton: {
    backgroundColor: '#059669',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  typeButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  backButton: {
    alignItems: 'center',
  },
  backText: {
    color: '#6b7280',
    fontSize: 14,
    fontWeight: '600',
  },
  quickAccess: {
    backgroundColor: '#f3f4f6',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  quickTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    textAlign: 'center',
    marginBottom: 12,
  },
  quickButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickBtn: {
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  quickText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '500',
  },
  version: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '700',
  },
});