import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import PanicButton from '../components/PanicButton';
import LanguageSelector from '../components/LanguageSelector';

export default function HomeScreen({ navigation }) {
  const [safetyScore, setSafetyScore] = useState(8.5);
  const [activeAlerts, setActiveAlerts] = useState(2);
  const [touristsMonitored, setTouristsMonitored] = useState(1247);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setSafetyScore(prev => Math.max(7.0, Math.min(10.0, prev + (Math.random() - 0.5) * 0.2)));
      setTouristsMonitored(prev => prev + Math.floor(Math.random() * 3));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const quickActions = [
    { title: 'Digital ID', icon: '🆔', color: '#1e40af', action: () => Alert.alert('Digital ID', 'Blockchain-secured tourist identity verified') },
    { title: 'Emergency', icon: '🚨', color: '#dc2626', action: () => Alert.alert('Emergency', 'Connecting to 112 & Tourist Helpline 1363') },
    { title: 'Live Track', icon: '📍', color: '#059669', action: () => Alert.alert('Tracking', 'Real-time location sharing activated') },
    { title: 'NE Tourism', icon: '🏔️', color: '#7c3aed', action: () => Alert.alert('Northeast', 'Pilot region active - Assam, Meghalaya, Tripura...') }
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>Welcome to ResQ</Text>
          <View style={styles.heroStats}>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>{safetyScore.toFixed(1)}</Text>
              <Text style={styles.heroStatLabel}>Safety Score</Text>
            </View>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>{touristsMonitored}</Text>
              <Text style={styles.heroStatLabel}>Protected</Text>
            </View>
          </View>
        </View>
        <View style={styles.heroImage}>
          <Text style={styles.heroEmoji}>🏔️</Text>
        </View>
      </View>

      {/* Emergency Quick Access */}
      <View style={styles.emergencySection}>
        <PanicButton />
      </View>

      {/* Main Features Grid */}
      <View style={styles.featuresGrid}>
        {quickActions.map((action, index) => (
          <TouchableOpacity key={index} style={styles.featureCard} onPress={action.action}>
            <View style={[styles.featureIcon, { backgroundColor: action.color }]}>
              <Text style={styles.featureIconText}>{action.icon}</Text>
            </View>
            <Text style={styles.featureTitle}>{action.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Live Alerts */}
      <View style={styles.alertsSection}>
        <View style={styles.alertsHeader}>
          <Text style={styles.alertsTitle}>🚨 Live Alerts</Text>
          <Text style={styles.alertsCount}>{activeAlerts} Active</Text>
        </View>
        <View style={styles.alertItem}>
          <View style={styles.alertDot} />
          <Text style={styles.alertText}>Elephant spotted near Kaziranga - 2km away</Text>
          <Text style={styles.alertTime}>5 min ago</Text>
        </View>
        <View style={styles.alertItem}>
          <View style={[styles.alertDot, { backgroundColor: '#f59e0b' }]} />
          <Text style={styles.alertText}>Heavy rainfall warning - Shillong region</Text>
          <Text style={styles.alertTime}>15 min ago</Text>
        </View>
      </View>

      {/* Services */}
      <View style={styles.servicesSection}>
        <Text style={styles.servicesTitle}>Emergency Services</Text>
        <View style={styles.servicesGrid}>
          <TouchableOpacity style={styles.serviceCard}>
            <Text style={styles.serviceIcon}>👮</Text>
            <Text style={styles.serviceText}>Police</Text>
            <Text style={styles.serviceNumber}>100</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard}>
            <Text style={styles.serviceIcon}>🏥</Text>
            <Text style={styles.serviceText}>Medical</Text>
            <Text style={styles.serviceNumber}>108</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard}>
            <Text style={styles.serviceIcon}>🎒</Text>
            <Text style={styles.serviceText}>Tourism</Text>
            <Text style={styles.serviceNumber}>1363</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard}>
            <Text style={styles.serviceIcon}>🔥</Text>
            <Text style={styles.serviceText}>Fire</Text>
            <Text style={styles.serviceNumber}>101</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Language & Settings */}
      <View style={styles.bottomSection}>
        <LanguageSelector />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  heroSection: {
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    backgroundColor: '#4f46e5',
    padding: 24,
    paddingTop: 40,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  heroContent: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#c7d2fe',
    marginBottom: 20,
    fontWeight: '500',
  },
  heroStats: {
    flexDirection: 'row',
  },
  heroStat: {
    marginRight: 24,
  },
  heroStatValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fbbf24',
  },
  heroStatLabel: {
    fontSize: 12,
    color: '#c7d2fe',
    fontWeight: '600',
  },
  heroImage: {
    alignItems: 'center',
  },
  heroEmoji: {
    fontSize: 64,
  },
  emergencySection: {
    padding: 20,
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureIconText: {
    fontSize: 24,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1f2937',
    textAlign: 'center',
  },
  alertsSection: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  alertsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  alertsTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1f2937',
  },
  alertsCount: {
    fontSize: 12,
    color: '#dc2626',
    fontWeight: '700',
    backgroundColor: '#fef2f2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  alertDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#dc2626',
    marginRight: 12,
  },
  alertText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  alertTime: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
  },
  servicesSection: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  servicesTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 12,
  },
  servicesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  serviceCard: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    marginHorizontal: 2,
  },
  serviceIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  serviceText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 2,
  },
  serviceNumber: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1f2937',
  },
  bottomSection: {
    padding: 16,
  },
});