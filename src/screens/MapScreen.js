import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import * as Location from 'expo-location';

export default function MapScreen() {
  const [currentLocation, setCurrentLocation] = useState({ lat: 26.1445, lng: 91.7362 });
  const [locationName, setLocationName] = useState('Getting location...');
  const [locationPermission, setLocationPermission] = useState(false);
  const [nearbyTourists, setNearbyTourists] = useState(47);
  const [activeAlerts, setActiveAlerts] = useState(2);
  const [animalAlerts, setAnimalAlerts] = useState([
    { id: 1, type: 'ELEPHANT', location: 'Kaziranga Sector 4', time: '5 min ago', severity: 'HIGH' },
    { id: 2, type: 'TIGER', location: 'Manas Forest', time: '15 min ago', severity: 'CRITICAL' },
    { id: 3, type: 'RHINO', location: 'Pobitora Wildlife', time: '30 min ago', severity: 'MEDIUM' }
  ]);

  useEffect(() => {
    getCurrentLocation();
    
    const timer = setInterval(() => {
      setNearbyTourists(prev => prev + Math.floor(Math.random() * 3 - 1));
      setActiveAlerts(prev => Math.max(0, prev + Math.floor(Math.random() * 2 - 1)));
      if (locationPermission) {
        getCurrentLocation();
      }
    }, 10000);
    return () => clearInterval(timer);
  }, [locationPermission]);

  const getCurrentLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationName('Location permission denied');
        Alert.alert(
          'Location Access',
          'ResQ needs location access to show your position and nearby safety alerts.',
          [{ text: 'OK' }]
        );
        return;
      }

      setLocationPermission(true);
      let location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      
      const { latitude, longitude } = location.coords;
      setCurrentLocation({ lat: latitude, lng: longitude });
      
      // Get location name
      let reverseGeocode = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });
      
      if (reverseGeocode.length > 0) {
        const address = reverseGeocode[0];
        const locationStr = `${address.city || address.district || 'Unknown'}, ${address.region || address.country || ''}`.replace(', ,', ',').replace(/^,|,$/g, '');
        setLocationName(locationStr);
      }
      
    } catch (error) {
      console.log('Location error:', error);
      setLocationName('Unable to get location');
      Alert.alert(
        'Location Error',
        'Unable to get your current location. Using default Northeast location.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleEmergencyAlert = () => {
    Alert.alert(
      '🚨 EMERGENCY BROADCAST',
      'Alert sent to all tourists in 5km radius:\n\n• Weather warning issued\n• Avoid river areas\n• Seek shelter immediately\n\nEmergency services notified.',
      [{ text: 'CONFIRMED' }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🗺️ RESQ LIVE MAP - NORTHEAST</Text>
        <View style={styles.statsRow}>
          <Text style={styles.stat}>📍 {nearbyTourists} Tourists</Text>
          <Text style={styles.stat}>🚨 {activeAlerts} Alerts</Text>
        </View>
      </View>
      
      {/* Web-Compatible Interactive Map */}
      <View style={styles.mapContainer}>
        <View style={styles.mapDisplay}>
          {/* Map Background */}
          <View style={styles.mapBackground}>
            <View style={styles.terrainOverlay} />
            
            {/* User Location */}
            <View style={styles.userLocationMarker}>
              <View style={styles.userDot} />
              <View style={styles.userPulse} />
            </View>
            
            {/* Animal Markers */}
            {animalAlerts.map((alert, index) => (
              <TouchableOpacity 
                key={alert.id} 
                style={[
                  styles.animalMarker,
                  {
                    top: `${20 + index * 25}%`,
                    left: `${30 + index * 20}%`,
                    backgroundColor: alert.severity === 'CRITICAL' ? '#dc2626' : 
                                    alert.severity === 'HIGH' ? '#f59e0b' : '#059669'
                  }
                ]}
                onPress={() => 
                  Alert.alert(
                    `${alert.type} SPOTTED`,
                    `Location: ${alert.location}\nTime: ${alert.time}\nSeverity: ${alert.severity}\n\nDistance: ${(Math.random() * 5 + 1).toFixed(1)}km from your location`,
                    [{ text: 'TRACK' }, { text: 'OK' }]
                  )
                }
              >
                <Text style={styles.animalIcon}>
                  {alert.type === 'ELEPHANT' ? '🐘' : alert.type === 'TIGER' ? '🐅' : '🦏'}
                </Text>
                <View style={styles.alertPulse} />
              </TouchableOpacity>
            ))}
            
            {/* Heat Zones */}
            <View style={styles.heatZone1} />
            <View style={styles.heatZone2} />
            <View style={styles.heatZone3} />
            
            {/* Safety Circle */}
            <View style={styles.safetyCircle} />
            
            {/* Grid Lines */}
            <View style={styles.gridLines}>
              <View style={styles.gridLineH1} />
              <View style={styles.gridLineH2} />
              <View style={styles.gridLineV1} />
              <View style={styles.gridLineV2} />
            </View>
          </View>
          
          {/* Location Info */}
          <View style={styles.locationInfo}>
            <Text style={styles.locationText}>📍 {locationName}</Text>
            <Text style={styles.coordinates}>{currentLocation.lat.toFixed(4)}, {currentLocation.lng.toFixed(4)}</Text>
          </View>
          
          {/* Map Controls */}
          <View style={styles.mapControls}>
            <TouchableOpacity style={styles.controlBtn}>
              <Text style={styles.controlText}>+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.controlBtn}>
              <Text style={styles.controlText}>-</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.locationBtn} onPress={getCurrentLocation}>
              <Text style={styles.locationBtnText}>📍</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      
      {/* Live Animal Alerts */}
      <View style={styles.alertsSection}>
        <Text style={styles.alertsTitle}>🐘 LIVE ANIMAL ALERTS</Text>
        {animalAlerts.map(alert => (
          <TouchableOpacity key={alert.id} style={styles.alertCard} onPress={() => 
            Alert.alert(
              `${alert.type} SPOTTED`,
              `Location: ${alert.location}\nTime: ${alert.time}\nSeverity: ${alert.severity}\n\nAll tourists in 5km radius have been notified.`,
              [{ text: 'UNDERSTOOD' }]
            )
          }>
            <Text style={styles.alertIcon}>
              {alert.type === 'ELEPHANT' ? '🐘' : alert.type === 'TIGER' ? '🐅' : '🦏'}
            </Text>
            <View style={styles.alertInfo}>
              <Text style={styles.alertType}>{alert.type} SPOTTED</Text>
              <Text style={styles.alertLocation}>{alert.location}</Text>
              <Text style={styles.alertTime}>{alert.time}</Text>
            </View>
            <View style={[styles.severityBadge, {
              backgroundColor: alert.severity === 'CRITICAL' ? '#dc2626' : 
                              alert.severity === 'HIGH' ? '#f59e0b' : '#059669'
            }]}>
              <Text style={styles.severityText}>{alert.severity}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
      
      {/* Emergency Controls */}
      <View style={styles.controlPanel}>
        <TouchableOpacity style={styles.emergencyBtn} onPress={handleEmergencyAlert}>
          <Text style={styles.btnText}>📢 EMERGENCY BROADCAST</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.heatMapBtn} onPress={() => 
          Alert.alert('🔥 HEAT MAP', 'Risk Analysis:\n• Animal Activity: High\n• Weather Risk: Medium\n• Terrain Risk: Low')
        }>
          <Text style={styles.btnText}>🔥 VIEW HEAT MAP</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#1e40af',
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  stat: {
    fontSize: 12,
    color: '#dbeafe',
    fontWeight: '600',
  },
  mapContainer: {
    margin: 16,
    height: 350,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  mapDisplay: {
    flex: 1,
    position: 'relative',
  },
  mapBackground: {
    flex: 1,
    backgroundColor: '#a7f3d0',
    position: 'relative',
  },
  terrainOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'linear-gradient(45deg, #10b981 25%, transparent 25%), linear-gradient(-45deg, #10b981 25%, transparent 25%)',
    opacity: 0.3,
  },
  userLocationMarker: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -12 }, { translateY: -12 }],
  },
  userDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#3b82f6',
    borderWidth: 3,
    borderColor: '#ffffff',
    zIndex: 2,
  },
  userPulse: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(59, 130, 246, 0.3)',
    top: -12,
    left: -12,
    zIndex: 1,
  },
  animalMarker: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  animalIcon: {
    fontSize: 20,
    zIndex: 2,
  },
  alertPulse: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(220, 38, 38, 0.2)',
    top: -10,
    left: -10,
    zIndex: 1,
  },
  heatZone1: {
    position: 'absolute',
    top: '20%',
    right: '15%',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(220, 38, 38, 0.4)',
  },
  heatZone2: {
    position: 'absolute',
    bottom: '25%',
    left: '20%',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(245, 158, 11, 0.4)',
  },
  heatZone3: {
    position: 'absolute',
    top: '60%',
    right: '30%',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(153, 27, 27, 0.4)',
  },
  safetyCircle: {
    position: 'absolute',
    top: '35%',
    left: '35%',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: 'rgba(59, 130, 246, 0.6)',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
  },
  gridLines: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  gridLineH1: {
    position: 'absolute',
    top: '33%',
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  gridLineH2: {
    position: 'absolute',
    top: '66%',
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  gridLineV1: {
    position: 'absolute',
    left: '33%',
    width: 1,
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  gridLineV2: {
    position: 'absolute',
    left: '66%',
    width: 1,
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  locationInfo: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  mapControls: {
    position: 'absolute',
    right: 16,
    top: 16,
  },
  controlBtn: {
    width: 36,
    height: 36,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  controlText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#374151',
  },
  locationBtn: {
    width: 36,
    height: 36,
    backgroundColor: '#059669',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  locationBtnText: {
    fontSize: 16,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1f2937',
  },
  coordinates: {
    fontSize: 10,
    color: '#6b7280',
    fontWeight: '500',
  },

  alertsSection: {
    margin: 16,
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  alertsTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 12,
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fef2f2',
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#dc2626',
  },
  alertIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  alertInfo: {
    flex: 1,
  },
  alertType: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1f2937',
  },
  alertLocation: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  alertTime: {
    fontSize: 10,
    color: '#9ca3af',
    fontWeight: '500',
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  severityText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
  },
  controlPanel: {
    margin: 16,
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  emergencyBtn: {
    backgroundColor: '#dc2626',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  heatMapBtn: {
    backgroundColor: '#f59e0b',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
});