import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export default function TouristDashboard() {
  const [touristData] = useState({
    name: 'John Doe',
    safetyScore: 8.5,
    currentLocation: 'Guwahati, Assam',
    nearbyAlerts: 2,
    tripDuration: '5 days remaining',
    emergencyContacts: 3
  });

  const [quickServices] = useState([
    { id: 1, title: 'Find Nearby Police', icon: '👮', color: '#1e40af' },
    { id: 2, title: 'Tourist Helpline', icon: '📞', color: '#059669' },
    { id: 3, title: 'Medical Emergency', icon: '🏥', color: '#dc2626' },
    { id: 4, title: 'Local Guide', icon: '🗺️', color: '#7c3aed' }
  ]);

  const ServiceCard = ({ title, icon, color }) => (
    <TouchableOpacity style={[styles.serviceCard, { borderLeftColor: color }]}>
      <Text style={styles.serviceIcon}>{icon}</Text>
      <Text style={styles.serviceTitle}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>👋 Welcome, {touristData.name}</Text>
      
      {/* Safety Status */}
      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>🛡️ YOUR SAFETY STATUS</Text>
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreValue}>{touristData.safetyScore}/10</Text>
          <Text style={styles.scoreLabel}>EXCELLENT</Text>
        </View>
        <Text style={styles.locationText}>📍 {touristData.currentLocation}</Text>
      </View>

      {/* Trip Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎒 TRIP INFORMATION</Text>
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={styles.infoValue}>{touristData.tripDuration}</Text>
            <Text style={styles.infoLabel}>Trip Duration</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoValue}>{touristData.nearbyAlerts}</Text>
            <Text style={styles.infoLabel}>Nearby Alerts</Text>
          </View>
        </View>
      </View>

      {/* Quick Services */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚡ QUICK SERVICES</Text>
        <View style={styles.servicesGrid}>
          {quickServices.map((service) => (
            <ServiceCard 
              key={service.id}
              title={service.title}
              icon={service.icon}
              color={service.color}
            />
          ))}
        </View>
      </View>

      {/* Safety Tips */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💡 SAFETY TIPS FOR NE REGION</Text>
        <Text style={styles.tip}>• Always inform someone about your travel plans</Text>
        <Text style={styles.tip}>• Keep emergency contacts handy</Text>
        <Text style={styles.tip}>• Respect local customs and traditions</Text>
        <Text style={styles.tip}>• Stay in designated tourist areas</Text>
        <Text style={styles.tip}>• Keep your Digital Tourist ID accessible</Text>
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
    fontSize: 24,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  statusCard: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 16,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#059669',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 16,
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: '900',
    color: '#059669',
  },
  scoreLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6b7280',
  },
  locationText: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '600',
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
    fontSize: 18,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  infoItem: {
    alignItems: 'center',
  },
  infoValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1e40af',
    marginBottom: 4,
  },
  infoLabel: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 12,
    width: '48%',
    marginBottom: 12,
    borderLeftWidth: 4,
    alignItems: 'center',
  },
  serviceIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  serviceTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    textAlign: 'center',
  },
  tip: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 8,
    fontWeight: '500',
  },
});