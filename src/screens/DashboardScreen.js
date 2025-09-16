import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export default function AuthorityDashboard() {
  const [touristData] = useState({
    totalTourists: 1247,
    activeTourists: 892,
    highRiskZones: 5,
    activeAlerts: 3,
    safetyScore: 8.7
  });

  const [recentAlerts] = useState([
    { id: 1, type: 'GEOFENCE', tourist: 'John Doe', location: 'Restricted Zone A', time: '2 min ago', severity: 'HIGH' },
    { id: 2, type: 'ANOMALY', tourist: 'Priya Sharma', location: 'Forest Trail B', time: '15 min ago', severity: 'MEDIUM' },
    { id: 3, type: 'PANIC', tourist: 'Mike Johnson', location: 'Cave System C', time: '1 hr ago', severity: 'CRITICAL' }
  ]);

  const StatCard = ({ title, value, color, icon }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <Text style={styles.statIcon}>{icon}</Text>
      <View>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statTitle}>{title}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>🏛️ AUTHORITY CONTROL DASHBOARD</Text>
      <Text style={styles.subtitle}>Ministry of DONER | Tourism | Home Affairs | State Police</Text>
      
      {/* Statistics Grid */}
      <View style={styles.statsGrid}>
        <StatCard title="Total Tourists" value={touristData.totalTourists} color="#1e40af" icon="👥" />
        <StatCard title="Active Now" value={touristData.activeTourists} color="#059669" icon="📍" />
        <StatCard title="High Risk Zones" value={touristData.highRiskZones} color="#dc2626" icon="⚠️" />
        <StatCard title="Active Alerts" value={touristData.activeAlerts} color="#f59e0b" icon="🚨" />
      </View>

      {/* Safety Score */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🛡️ OVERALL SAFETY SCORE</Text>
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreValue}>{touristData.safetyScore}/10</Text>
          <Text style={styles.scoreLabel}>EXCELLENT SAFETY RATING</Text>
        </View>
      </View>

      {/* Recent Alerts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🚨 RECENT ALERTS</Text>
        {recentAlerts.map((alert) => (
          <View key={alert.id} style={styles.alertCard}>
            <View style={styles.alertHeader}>
              <Text style={styles.alertType}>{alert.type}</Text>
              <Text style={[styles.severity, { 
                color: alert.severity === 'CRITICAL' ? '#dc2626' : 
                       alert.severity === 'HIGH' ? '#f59e0b' : '#059669' 
              }]}>
                {alert.severity}
              </Text>
            </View>
            <Text style={styles.alertTourist}>Tourist: {alert.tourist}</Text>
            <Text style={styles.alertLocation}>Location: {alert.location}</Text>
            <Text style={styles.alertTime}>{alert.time}</Text>
          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚡ QUICK ACTIONS</Text>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>📊 Generate Heat Map</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>📋 Auto E-FIR Generation</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>🔍 AI Anomaly Analysis</Text>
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
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    color: '#1f2937',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    width: '48%',
    marginBottom: 12,
    borderLeftWidth: 4,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1f2937',
  },
  statTitle: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  section: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  scoreContainer: {
    alignItems: 'center',
    paddingVertical: 20,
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
    marginTop: 8,
  },
  alertCard: {
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  alertType: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1f2937',
  },
  severity: {
    fontSize: 12,
    fontWeight: '700',
  },
  alertTourist: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  alertLocation: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  alertTime: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
  },
  actionButton: {
    backgroundColor: '#1e40af',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
  },
  actionText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});