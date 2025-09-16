import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export default function AlertScreen() {
  const [alerts] = useState([
    {
      id: 1,
      type: 'GEOFENCE',
      message: 'Entered restricted area near Central Park',
      time: '2 minutes ago',
      severity: 'HIGH'
    },
    {
      id: 2,
      type: 'SAFETY',
      message: 'Welcome to safe zone - Times Square',
      time: '15 minutes ago',
      severity: 'LOW'
    },
    {
      id: 3,
      type: 'EMERGENCY',
      message: 'Panic button test completed',
      time: '1 hour ago',
      severity: 'MEDIUM'
    }
  ]);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'HIGH': return '#ef4444';
      case 'MEDIUM': return '#f97316';
      case 'LOW': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚨 Alert History</Text>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {alerts.map((alert) => (
          <View key={alert.id} style={styles.alertCard}>
            <View style={styles.alertHeader}>
              <Text style={styles.alertType}>{alert.type}</Text>
              <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(alert.severity) }]}>
                <Text style={styles.severityText}>{alert.severity}</Text>
              </View>
            </View>
            <Text style={styles.alertMessage}>{alert.message}</Text>
            <Text style={styles.alertTime}>{alert.time}</Text>
          </View>
        ))}
        
        <TouchableOpacity style={styles.clearButton}>
          <Text style={styles.clearText}>Clear All Alerts</Text>
        </TouchableOpacity>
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
  alertCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  alertType: {
    fontSize: 16,
    fontWeight: '800',
    color: '#ffffff',
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  severityText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },
  alertMessage: {
    fontSize: 16,
    color: '#cbd5e1',
    marginBottom: 8,
    fontWeight: '600',
  },
  alertTime: {
    fontSize: 14,
    color: '#94a3b8',
    fontWeight: '500',
  },
  clearButton: {
    backgroundColor: '#ef4444',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  clearText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});