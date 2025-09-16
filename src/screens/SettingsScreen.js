import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Switch } from 'react-native';

export default function SettingsScreen() {
  const [settings, setSettings] = useState({
    notifications: true,
    geofencing: true,
    offlineMode: true,
    emergencyContacts: true,
    locationSharing: false,
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const SettingItem = ({ title, description, value, onToggle }) => (
    <View style={styles.settingItem}>
      <View style={styles.settingText}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingDesc}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '#374151', true: '#3b82f6' }}
        thumbColor={value ? '#ffffff' : '#9ca3af'}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚙️ Settings</Text>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Safety Features</Text>
          
          <SettingItem
            title="Push Notifications"
            description="Receive emergency and safety alerts"
            value={settings.notifications}
            onToggle={() => toggleSetting('notifications')}
          />
          
          <SettingItem
            title="Geofencing Alerts"
            description="Get notified when entering restricted areas"
            value={settings.geofencing}
            onToggle={() => toggleSetting('geofencing')}
          />
          
          <SettingItem
            title="Offline Mode"
            description="Store data locally when internet unavailable"
            value={settings.offlineMode}
            onToggle={() => toggleSetting('offlineMode')}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy & Security</Text>
          
          <SettingItem
            title="Emergency Contacts"
            description="Allow access to emergency contact info"
            value={settings.emergencyContacts}
            onToggle={() => toggleSetting('emergencyContacts')}
          />
          
          <SettingItem
            title="Location Sharing"
            description="Share location with emergency services"
            value={settings.locationSharing}
            onToggle={() => toggleSetting('locationSharing')}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>
          <Text style={styles.infoText}>Version: 1.0.0 (Prototype)</Text>
          <Text style={styles.infoText}>Build: React Native Web</Text>
          <Text style={styles.infoText}>Future: Blockchain Integration</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
  },
  section: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  settingText: {
    flex: 1,
    marginRight: 16,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  settingDesc: {
    fontSize: 14,
    color: '#94a3b8',
    fontWeight: '500',
  },
  infoText: {
    fontSize: 16,
    color: '#cbd5e1',
    marginVertical: 4,
    fontWeight: '600',
  },
});