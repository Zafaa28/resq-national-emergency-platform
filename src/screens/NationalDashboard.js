import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export default function NationalDashboard() {
  const [nationalData] = useState({
    totalTourists: 45672,
    activeStates: 28,
    pilotRegion: 'Northeast',
    criticalAlerts: 12,
    safetyScore: 8.9
  });

  const [stateData] = useState([
    { state: 'Assam', tourists: 1247, alerts: 3, status: 'PILOT' },
    { state: 'Goa', tourists: 8934, alerts: 8, status: 'READY' },
    { state: 'Rajasthan', tourists: 12456, alerts: 15, status: 'READY' },
    { state: 'Kerala', tourists: 6789, alerts: 5, status: 'READY' },
    { state: 'Himachal', tourists: 4321, alerts: 7, status: 'READY' }
  ]);

  const [integrations] = useState([
    { system: 'Aadhaar Integration', status: 'ACTIVE', coverage: '100%' },
    { system: 'DigiYatra Connect', status: 'ACTIVE', coverage: '85%' },
    { system: 'IRCTC Railways', status: 'TESTING', coverage: '60%' },
    { system: 'FASTag Tolls', status: 'READY', coverage: '90%' },
    { system: 'Police CCTNS', status: 'ACTIVE', coverage: '75%' }
  ]);

  const StateCard = ({ state, tourists, alerts, status }) => (
    <View style={[styles.stateCard, { borderLeftColor: status === 'PILOT' ? '#059669' : '#3b82f6' }]}>
      <View style={styles.stateHeader}>
        <Text style={styles.stateName}>{state}</Text>
        <Text style={[styles.stateStatus, { 
          color: status === 'PILOT' ? '#059669' : '#3b82f6' 
        }]}>{status}</Text>
      </View>
      <Text style={styles.stateData}>👥 {tourists} tourists</Text>
      <Text style={styles.stateData}>🚨 {alerts} active alerts</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>🇮🇳 NATIONAL TOURIST SAFETY COMMAND CENTER</Text>
      
      {/* National Overview */}
      <View style={styles.overviewCard}>
        <Text style={styles.overviewTitle}>📊 INDIA-WIDE OVERVIEW</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{nationalData.totalTourists.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Total Tourists</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{nationalData.activeStates}</Text>
            <Text style={styles.statLabel}>States/UTs</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{nationalData.safetyScore}/10</Text>
            <Text style={styles.statLabel}>Safety Score</Text>
          </View>
        </View>
      </View>

      {/* Pilot Region Status */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🚀 PILOT REGION: NORTHEAST</Text>
        <View style={styles.pilotStatus}>
          <Text style={styles.pilotText}>✅ Phase 1: Successfully deployed in 8 NE states</Text>
          <Text style={styles.pilotText}>🔄 Phase 2: Integration with national systems</Text>
          <Text style={styles.pilotText}>📈 Phase 3: Ready for pan-India rollout</Text>
        </View>
      </View>

      {/* State-wise Deployment */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🗺️ STATE-WISE DEPLOYMENT STATUS</Text>
        {stateData.map((state, index) => (
          <StateCard 
            key={index}
            state={state.state}
            tourists={state.tourists}
            alerts={state.alerts}
            status={state.status}
          />
        ))}
      </View>

      {/* System Integrations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔗 DIGITAL INDIA INTEGRATIONS</Text>
        {integrations.map((integration, index) => (
          <View key={index} style={styles.integrationCard}>
            <View style={styles.integrationHeader}>
              <Text style={styles.integrationName}>{integration.system}</Text>
              <Text style={[styles.integrationStatus, {
                color: integration.status === 'ACTIVE' ? '#059669' : 
                       integration.status === 'TESTING' ? '#f59e0b' : '#3b82f6'
              }]}>{integration.status}</Text>
            </View>
            <Text style={styles.integrationCoverage}>Coverage: {integration.coverage}</Text>
          </View>
        ))}
      </View>

      {/* National Rollout Plan */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎯 NATIONAL ROLLOUT ROADMAP</Text>
        <View style={styles.roadmapItem}>
          <Text style={styles.roadmapPhase}>PHASE 1 (COMPLETED)</Text>
          <Text style={styles.roadmapDesc}>Northeast Pilot - 8 states, 50K+ tourists</Text>
        </View>
        <View style={styles.roadmapItem}>
          <Text style={styles.roadmapPhase}>PHASE 2 (IN PROGRESS)</Text>
          <Text style={styles.roadmapDesc}>Major Tourist States - Goa, Rajasthan, Kerala, HP</Text>
        </View>
        <View style={styles.roadmapItem}>
          <Text style={styles.roadmapPhase}>PHASE 3 (PLANNED)</Text>
          <Text style={styles.roadmapDesc}>All India Rollout - 28 States + 8 UTs</Text>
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
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    color: '#1f2937',
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  overviewCard: {
    backgroundColor: '#1e40af',
    padding: 24,
    borderRadius: 16,
    marginBottom: 20,
  },
  overviewTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '900',
    color: '#ffffff',
  },
  statLabel: {
    fontSize: 12,
    color: '#dbeafe',
    fontWeight: '600',
    marginTop: 4,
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
  pilotStatus: {
    backgroundColor: '#f0fdf4',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#059669',
  },
  pilotText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
    fontWeight: '600',
  },
  stateCard: {
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
  },
  stateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  stateName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1f2937',
  },
  stateStatus: {
    fontSize: 12,
    fontWeight: '700',
  },
  stateData: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
    fontWeight: '600',
  },
  integrationCard: {
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  integrationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  integrationName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1f2937',
  },
  integrationStatus: {
    fontSize: 12,
    fontWeight: '700',
  },
  integrationCoverage: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  roadmapItem: {
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
  },
  roadmapPhase: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1e40af',
    marginBottom: 4,
  },
  roadmapDesc: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '600',
  },
});