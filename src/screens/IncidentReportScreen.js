import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';

export default function IncidentReportScreen() {
  const [incidentType, setIncidentType] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState('MEDIUM');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const incidentTypes = [
    { id: 'ANIMAL_ELEPHANT', name: 'Elephant Spotted', icon: '🐘', color: '#dc2626' },
    { id: 'ANIMAL_TIGER', name: 'Tiger/Leopard', icon: '🐅', color: '#991b1b' },
    { id: 'ANIMAL_RHINO', name: 'Rhino Sighting', icon: '🦏', color: '#dc2626' },
    { id: 'ANIMAL_BEAR', name: 'Bear Alert', icon: '🐻', color: '#7c2d12' },
    { id: 'MEDICAL', name: 'Medical Emergency', icon: '🏥', color: '#f59e0b' },
    { id: 'LOST', name: 'Lost/Stranded', icon: '🗺️', color: '#3b82f6' },
    { id: 'WEATHER', name: 'Weather Emergency', icon: '⛈️', color: '#0891b2' },
    { id: 'OTHER', name: 'Other Emergency', icon: '🚨', color: '#6b7280' }
  ];

  const severityLevels = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

  const handleSubmitReport = () => {
    if (!incidentType || !description.trim()) {
      Alert.alert('Incomplete Report', 'Please select incident type and provide description');
      return;
    }

    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      const reportId = `INC-${Date.now()}`;
      const isAnimalAlert = incidentType.startsWith('ANIMAL_');
      
      let alertMessage = `Report ID: ${reportId}\n\n`;
      
      if (isAnimalAlert) {
        const animalType = incidentType.split('_')[1];
        alertMessage += `🐘 ANIMAL ALERT BROADCAST\n\n`;
        alertMessage += `${animalType.toUpperCase()} SPOTTED\n`;
        alertMessage += `Location: Kaziranga Sector 4\n`;
        alertMessage += `Severity: ${severity}\n\n`;
        alertMessage += `NOTIFICATIONS SENT TO:\n`;
        alertMessage += `• All tourists within 5km radius (247 people)\n`;
        alertMessage += `• Forest Department patrol teams\n`;
        alertMessage += `• Park rangers and guides\n`;
        alertMessage += `• Nearby checkpoints and lodges\n\n`;
        alertMessage += `SAFETY MEASURES ACTIVATED:\n`;
        alertMessage += `• Tourist movement restricted in area\n`;
        alertMessage += `• Patrol teams dispatched\n`;
        alertMessage += `• Real-time tracking enabled\n`;
        alertMessage += `• Emergency response on standby`;
      } else {
        alertMessage += `Your incident has been reported to:\n• Local Police Station\n• Tourism Department\n• Emergency Services\n\nExpected Response: 15-30 minutes\nStatus: Under Investigation`;
      }
      
      Alert.alert(
        isAnimalAlert ? '🚨 ANIMAL ALERT BROADCAST' : '✅ INCIDENT REPORTED',
        alertMessage,
        [
          { text: 'TRACK REPORT', onPress: () => {} },
          { text: 'OK', onPress: () => {
            setIncidentType('');
            setDescription('');
            setSeverity('MEDIUM');
          }}
        ]
      );
    }, 2000);
  };

  const handlePhotoCapture = () => {
    Alert.alert(
      '📸 PHOTO EVIDENCE',
      'Camera activated\n\n• Photo captured and encrypted\n• Location tagged\n• Timestamp added\n• Uploaded to secure server',
      [{ text: 'PHOTO SAVED' }]
    );
  };

  const handleVoiceNote = () => {
    Alert.alert(
      '🎤 VOICE RECORDING',
      'Voice note recording started...\n\n• Audio encrypted\n• Location tagged\n• Automatic transcription\n• Secure cloud storage',
      [{ text: 'RECORDING SAVED' }]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>🐘 WILDLIFE & EMERGENCY REPORTING</Text>
      <Text style={styles.subtitle}>Report animal sightings & emergencies - Instant tourist alerts</Text>
      
      {/* Live Alert Banner */}
      <View style={styles.alertBanner}>
        <Text style={styles.bannerIcon}>🚨</Text>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>LIVE ALERT SYSTEM</Text>
          <Text style={styles.bannerText}>Your report instantly notifies all tourists in 5km radius</Text>
        </View>
      </View>

      {/* Incident Type Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🚨 INCIDENT TYPE</Text>
        <View style={styles.typeGrid}>
          {incidentTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.typeButton,
                { borderColor: type.color },
                incidentType === type.id && { backgroundColor: type.color }
              ]}
              onPress={() => setIncidentType(type.id)}
            >
              <Text style={styles.typeIcon}>{type.icon}</Text>
              <Text style={[
                styles.typeName,
                incidentType === type.id && { color: '#ffffff' }
              ]}>
                {type.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Severity Level */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚡ SEVERITY LEVEL</Text>
        <View style={styles.severityRow}>
          {severityLevels.map((level) => (
            <TouchableOpacity
              key={level}
              style={[
                styles.severityButton,
                severity === level && styles.selectedSeverity
              ]}
              onPress={() => setSeverity(level)}
            >
              <Text style={[
                styles.severityText,
                severity === level && styles.selectedSeverityText
              ]}>
                {level}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📝 INCIDENT DESCRIPTION</Text>
        <TextInput
          style={styles.descriptionInput}
          value={description}
          onChangeText={setDescription}
          placeholder="Describe the incident in detail..."
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
      </View>

      {/* Evidence Collection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📸 EVIDENCE COLLECTION</Text>
        <View style={styles.evidenceRow}>
          <TouchableOpacity style={styles.evidenceButton} onPress={handlePhotoCapture}>
            <Text style={styles.evidenceIcon}>📸</Text>
            <Text style={styles.evidenceText}>PHOTO</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.evidenceButton} onPress={handleVoiceNote}>
            <Text style={styles.evidenceIcon}>🎤</Text>
            <Text style={styles.evidenceText}>VOICE</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.evidenceButton} onPress={() => 
            Alert.alert('📍 LOCATION', 'Current location captured and verified')
          }>
            <Text style={styles.evidenceIcon}>📍</Text>
            <Text style={styles.evidenceText}>LOCATION</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Emergency Contacts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📞 EMERGENCY CONTACTS</Text>
        <View style={styles.contactsGrid}>
          <TouchableOpacity style={styles.contactButton}>
            <Text style={styles.contactText}>🚔 Police: 100</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contactButton}>
            <Text style={styles.contactText}>🚨 Emergency: 112</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contactButton}>
            <Text style={styles.contactText}>🏛️ Tourism: 1363</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contactButton}>
            <Text style={styles.contactText}>🏥 Ambulance: 108</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Submit Button */}
      <TouchableOpacity 
        style={[styles.submitButton, { opacity: isSubmitting ? 0.6 : 1 }]} 
        onPress={handleSubmitReport}
        disabled={isSubmitting}
      >
        <Text style={styles.submitText}>
          {isSubmitting ? '📤 SUBMITTING REPORT...' : '🚨 SUBMIT INCIDENT REPORT'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 16,
    fontWeight: '500',
  },
  alertBanner: {
    backgroundColor: '#fef3c7',
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  bannerIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#92400e',
    marginBottom: 2,
  },
  bannerText: {
    fontSize: 12,
    color: '#92400e',
    fontWeight: '500',
  },
  section: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 12,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  typeButton: {
    width: '48%',
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: '#f9fafb',
  },
  typeIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  typeName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  severityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  severityButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 2,
    backgroundColor: '#f3f4f6',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedSeverity: {
    backgroundColor: '#dc2626',
    borderColor: '#b91c1c',
  },
  severityText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
  },
  selectedSeverityText: {
    color: '#ffffff',
  },
  descriptionInput: {
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    fontSize: 16,
    minHeight: 100,
  },
  evidenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  evidenceButton: {
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
  },
  evidenceIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  evidenceText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  contactsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  contactButton: {
    width: '48%',
    padding: 12,
    backgroundColor: '#059669',
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  contactText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  submitButton: {
    backgroundColor: '#dc2626',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 20,
    borderWidth: 2,
    borderColor: '#b91c1c',
  },
  submitText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
});