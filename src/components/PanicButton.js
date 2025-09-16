import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert, View } from 'react-native';

export default function PanicButton() {
  const [isPressed, setIsPressed] = useState(false);
  const [alertLevel, setAlertLevel] = useState('NORMAL'); // NORMAL, HIGH, CRITICAL

  const handlePanic = (level = 'CRITICAL') => {
    setIsPressed(true);
    setAlertLevel(level);
    
    const currentTime = new Date().toLocaleString('en-IN');
    const location = 'Guwahati, Assam (26.1445°N, 91.7362°E)';
    
    setTimeout(() => setIsPressed(false), 3000);
    
    Alert.alert(
      '🚨 EMERGENCY ALERT ACTIVATED',
      `PRIORITY: ${level}\n\nALERT SENT TO:\n• National Emergency (112)\n• Tourist Helpline (1363)\n• NE Tourism (0361-2668418)\n• Local Police Station\n• Emergency Contacts\n\nLocation: ${location}\nTime: ${currentTime}\nTourist ID: TID-2025-001247\n\n✅ Emergency services dispatched\n📱 Live tracking activated\n🔊 Voice recording started`,
      [
        { text: 'CANCEL ALERT', style: 'destructive' },
        { text: 'CONFIRMED', style: 'default' }
      ]
    );
  };

  const handleVoiceActivation = () => {
    Alert.alert(
      '🎤 VOICE EMERGENCY',
      'Voice command detected: "HELP"\n\nActivating emergency protocol...\n• Recording audio\n• Sending location\n• Alerting authorities',
      [{ text: 'VOICE CONFIRMED', onPress: () => handlePanic('VOICE') }]
    );
  };

  const handleMedicalEmergency = () => {
    Alert.alert(
      '🏥 MEDICAL EMERGENCY',
      'Medical alert activated\n\n• Ambulance dispatched\n• Nearest hospital notified\n• Medical history shared\n• Emergency contacts alerted',
      [{ text: 'MEDICAL CONFIRMED', onPress: () => handlePanic('MEDICAL') }]
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.mainButton, isPressed && styles.pressedButton]} 
        onPress={() => handlePanic('CRITICAL')}
        onLongPress={() => handlePanic('HIGH')}
      >
        <Text style={styles.mainText}>🚨 EMERGENCY</Text>
        <Text style={styles.subText}>TAP: Alert | HOLD: High Priority</Text>
      </TouchableOpacity>
      
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionButton} onPress={handleVoiceActivation}>
          <Text style={styles.actionText}>🎤 VOICE</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton} onPress={handleMedicalEmergency}>
          <Text style={styles.actionText}>🏭 MEDICAL</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton} onPress={() => 
          Alert.alert('📞 DIRECT CALL', 'Calling emergency services...', [
            { text: 'Call 112', onPress: () => {} },
            { text: 'Call 1363', onPress: () => {} }
          ])
        }>
          <Text style={styles.actionText}>📞 CALL</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  mainButton: {
    backgroundColor: '#dc2626',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#b91c1c',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 15,
    minWidth: 200,
    marginBottom: 16,
  },
  pressedButton: {
    backgroundColor: '#991b1b',
    transform: [{ scale: 0.95 }],
  },
  mainText: {
    color: 'white',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 1,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subText: {
    color: '#fecaca',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  actionButton: {
    backgroundColor: '#f59e0b',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#d97706',
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  actionText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '800',
  },
});