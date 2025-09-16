import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function MapViewComponent({ location, zones }) {
  const [userLocation, setUserLocation] = useState(location || { lat: 26.1445, lng: 91.7362 });
  const [trackingEnabled, setTrackingEnabled] = useState(true);
  const [mapMode, setMapMode] = useState('HEAT'); // SATELLITE, TERRAIN, HEAT
  const [animalAlerts, setAnimalAlerts] = useState([
    { id: 1, type: 'ELEPHANT', lat: 26.5775, lng: 93.1717, time: '5 min ago', severity: 'HIGH' },
    { id: 2, type: 'TIGER', lat: 26.6307, lng: 92.7926, time: '2 hrs ago', severity: 'CRITICAL' },
    { id: 3, type: 'RHINO', lat: 26.5644, lng: 93.1717, time: '30 min ago', severity: 'MEDIUM' }
  ]);
  const [heatMapData, setHeatMapData] = useState([
    { lat: 26.5775, lng: 93.1717, intensity: 0.9, type: 'ANIMAL' }, // Kaziranga
    { lat: 26.1445, lng: 91.7362, intensity: 0.3, type: 'SAFE' }, // Guwahati
    { lat: 25.5788, lng: 91.8933, intensity: 0.7, type: 'WEATHER' }, // Shillong
    { lat: 27.0844, lng: 92.7186, intensity: 0.8, type: 'TERRAIN' } // Tawang
  ]);
  
  useEffect(() => {
    if (trackingEnabled) {
      const timer = setInterval(() => {
        setUserLocation(prev => ({
          lat: prev.lat + (Math.random() - 0.5) * 0.001,
          lng: prev.lng + (Math.random() - 0.5) * 0.001
        }));
        // Simulate new animal alerts
        if (Math.random() > 0.8) {
          const newAlert = {
            id: Date.now(),
            type: ['ELEPHANT', 'TIGER', 'LEOPARD'][Math.floor(Math.random() * 3)],
            lat: 26.1445 + (Math.random() - 0.5) * 0.5,
            lng: 91.7362 + (Math.random() - 0.5) * 0.5,
            time: 'Just now',
            severity: ['HIGH', 'CRITICAL', 'MEDIUM'][Math.floor(Math.random() * 3)]
          };
          setAnimalAlerts(prev => [newAlert, ...prev.slice(0, 4)]);
        }
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [trackingEnabled]);

  const toggleTracking = () => {
    setTrackingEnabled(!trackingEnabled);
    Alert.alert(
      trackingEnabled ? '📵 GPS DISABLED' : '📶 GPS ENABLED',
      trackingEnabled ? 'Location tracking stopped' : 'Real-time tracking activated'
    );
  };

  const switchMapMode = () => {
    const modes = ['SATELLITE', 'TERRAIN', 'HEAT'];
    const current = modes.indexOf(mapMode);
    setMapMode(modes[(current + 1) % modes.length]);
  };

  const [zoomLevel, setZoomLevel] = useState(10);
  const [mapCenter, setMapCenter] = useState({ lat: 26.1445, lng: 91.7362 });
  const [isDragging, setIsDragging] = useState(false);

  const zoomIn = () => setZoomLevel(prev => Math.min(prev + 2, 18));
  const zoomOut = () => setZoomLevel(prev => Math.max(prev - 2, 6));

  const renderRealTimeMap = () => {
    const mapScale = zoomLevel / 10;
    
    return (
      <View style={styles.realMapContainer}>
        {/* Map Tiles Background */}
        <View style={[styles.mapTiles, { transform: [{ scale: mapScale }] }]}>
          {/* Terrain Background */}
          <View style={styles.terrainLayer}>
            {/* Rivers */}
            <View style={styles.river1} />
            <View style={styles.river2} />
            
            {/* Forest Areas */}
            <View style={styles.forest1} />
            <View style={styles.forest2} />
            <View style={styles.forest3} />
            
            {/* Roads */}
            <View style={styles.highway1} />
            <View style={styles.highway2} />
            <View style={styles.localRoad1} />
            <View style={styles.localRoad2} />
          </View>
          
          {/* Heat Map Overlay */}
          {mapMode === 'HEAT' && (
            <View style={styles.heatMapLayer}>
              {heatMapData.map((point, index) => {
                const x = ((point.lng - mapCenter.lng) * 1000 + 200) * mapScale;
                const y = ((mapCenter.lat - point.lat) * 1000 + 200) * mapScale;
                return (
                  <View key={index} style={[
                    styles.heatCircle,
                    {
                      left: x,
                      top: y,
                      backgroundColor: point.intensity > 0.7 ? '#dc2626' : 
                                      point.intensity > 0.4 ? '#f59e0b' : '#10b981',
                      opacity: point.intensity * 0.7,
                      width: 60 * mapScale,
                      height: 60 * mapScale,
                      borderRadius: 30 * mapScale
                    }
                  ]} />
                );
              })}
            </View>
          )}
          
          {/* Animal Markers */}
          {animalAlerts.map((alert) => {
            const x = ((alert.lng - mapCenter.lng) * 1000 + 200) * mapScale;
            const y = ((mapCenter.lat - alert.lat) * 1000 + 200) * mapScale;
            return (
              <TouchableOpacity key={alert.id} style={[
                styles.realAnimalMarker,
                {
                  left: x - 15,
                  top: y - 15,
                  backgroundColor: alert.severity === 'CRITICAL' ? '#991b1b' : 
                                  alert.severity === 'HIGH' ? '#dc2626' : '#f59e0b'
                }
              ]} onPress={() => 
                Alert.alert(
                  `🐘 ${alert.type} ALERT`,
                  `Location: ${alert.lat.toFixed(4)}, ${alert.lng.toFixed(4)}\nTime: ${alert.time}\nSeverity: ${alert.severity}\n\nDistance: ${((Math.abs(alert.lat - userLocation.lat) + Math.abs(alert.lng - userLocation.lng)) * 111).toFixed(1)}km\n\nAll tourists in 5km radius notified.`,
                  [{ text: 'TRACK ANIMAL' }, { text: 'OK' }]
                )
              }>
                <Text style={styles.realAnimalIcon}>
                  {alert.type === 'ELEPHANT' ? '🐘' : 
                   alert.type === 'TIGER' ? '🐅' : 
                   alert.type === 'RHINO' ? '🦏' : '🐆'}
                </Text>
                <View style={styles.alertPulse} />
              </TouchableOpacity>
            );
          })}
          
          {/* User Location with Accuracy Circle */}
          <View style={[
            styles.userAccuracyCircle,
            {
              left: ((userLocation.lng - mapCenter.lng) * 1000 + 200) * mapScale - 25,
              top: ((mapCenter.lat - userLocation.lat) * 1000 + 200) * mapScale - 25,
              width: 50 * mapScale,
              height: 50 * mapScale,
              borderRadius: 25 * mapScale
            }
          ]} />
          
          <View style={[
            styles.realUserMarker,
            {
              left: ((userLocation.lng - mapCenter.lng) * 1000 + 200) * mapScale - 12,
              top: ((mapCenter.lat - userLocation.lat) * 1000 + 200) * mapScale - 12
            }
          ]}>
            <View style={styles.userDot} />
            <View style={styles.userPulseRing} />
          </View>
          
          {/* City Labels */}
          <View style={[
            styles.cityLabel,
            {
              left: ((91.7362 - mapCenter.lng) * 1000 + 200) * mapScale - 30,
              top: ((mapCenter.lat - 26.1445) * 1000 + 200) * mapScale + 20
            }
          ]}>
            <Text style={styles.cityText}>Guwahati</Text>
          </View>
          
          <View style={[
            styles.cityLabel,
            {
              left: ((93.1717 - mapCenter.lng) * 1000 + 200) * mapScale - 30,
              top: ((mapCenter.lat - 26.5775) * 1000 + 200) * mapScale + 20
            }
          ]}>
            <Text style={styles.cityText}>Kaziranga</Text>
          </View>
        </View>
        
        {/* Map Controls */}
        <View style={styles.mapControls}>
          <TouchableOpacity style={styles.zoomBtn} onPress={zoomIn}>
            <Text style={styles.zoomText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.zoomBtn} onPress={zoomOut}>
            <Text style={styles.zoomText}>-</Text>
          </TouchableOpacity>
        </View>
        
        {/* Compass */}
        <View style={styles.compass}>
          <Text style={styles.compassText}>N</Text>
        </View>
        
        {/* Scale Bar */}
        <View style={styles.scaleBar}>
          <View style={styles.scaleLine} />
          <Text style={styles.scaleText}>{Math.round(10 / mapScale)}km</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        <View style={styles.mapHeader}>
          <Text style={styles.coordinates}>
            📍 {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
          </Text>
          <TouchableOpacity style={styles.modeBtn} onPress={switchMapMode}>
            <Text style={styles.modeBtnText}>{mapMode}</Text>
          </TouchableOpacity>
        </View>
        
        {renderRealTimeMap()}
        
        {/* Animal Alerts Panel */}
        <View style={styles.alertsPanel}>
          <Text style={styles.alertsPanelTitle}>🐘 LIVE ANIMAL ALERTS</Text>
          {animalAlerts.slice(0, 2).map(alert => (
            <View key={alert.id} style={styles.alertItem}>
              <Text style={styles.alertIcon}>
                {alert.type === 'ELEPHANT' ? '🐘' : 
                 alert.type === 'TIGER' ? '🐅' : '🦏'}
              </Text>
              <View style={styles.alertInfo}>
                <Text style={styles.alertType}>{alert.type} SPOTTED</Text>
                <Text style={styles.alertTime}>{alert.time}</Text>
              </View>
              <View style={[styles.severityBadge, {
                backgroundColor: alert.severity === 'CRITICAL' ? '#dc2626' : 
                                alert.severity === 'HIGH' ? '#f59e0b' : '#059669'
              }]}>
                <Text style={styles.severityText}>{alert.severity}</Text>
              </View>
            </View>
          ))}
        </View>
        
        <View style={styles.controls}>
          <TouchableOpacity style={[styles.controlBtn, { 
            backgroundColor: trackingEnabled ? '#059669' : '#6b7280' 
          }]} onPress={toggleTracking}>
            <Text style={styles.controlText}>
              {trackingEnabled ? '📶 LIVE GPS' : '📵 GPS OFF'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.controlBtn} onPress={() => 
            Alert.alert('🔥 HEAT MAP', `Risk Analysis:\n• Animal Activity: High\n• Weather Risk: Medium\n• Terrain Risk: Low\n• Overall Safety: 7.2/10`)
          }>
            <Text style={styles.controlText}>🔥 HEAT MAP</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapContainer: {
    flex: 1,
    margin: 16,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  mapHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    padding: 8,
  },
  coordinates: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  modeBtn: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  modeBtnText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
  },
  realMapContainer: {
    flex: 1,
    backgroundColor: '#e8f4f8',
    overflow: 'hidden',
    position: 'relative',
  },
  mapTiles: {
    width: 400,
    height: 400,
    position: 'absolute',
    left: 0,
    top: 0,
  },
  terrainLayer: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f0f9f0',
    position: 'relative',
  },
  river1: {
    position: 'absolute',
    width: 300,
    height: 8,
    backgroundColor: '#3b82f6',
    top: '40%',
    left: '10%',
    borderRadius: 4,
    transform: [{ rotate: '15deg' }],
  },
  river2: {
    position: 'absolute',
    width: 200,
    height: 6,
    backgroundColor: '#3b82f6',
    top: '70%',
    left: '60%',
    borderRadius: 3,
    transform: [{ rotate: '-20deg' }],
  },
  forest1: {
    position: 'absolute',
    width: 120,
    height: 120,
    backgroundColor: '#059669',
    top: '20%',
    left: '60%',
    borderRadius: 60,
    opacity: 0.7,
  },
  forest2: {
    position: 'absolute',
    width: 80,
    height: 80,
    backgroundColor: '#047857',
    top: '60%',
    left: '20%',
    borderRadius: 40,
    opacity: 0.8,
  },
  forest3: {
    position: 'absolute',
    width: 100,
    height: 100,
    backgroundColor: '#065f46',
    top: '10%',
    left: '10%',
    borderRadius: 50,
    opacity: 0.6,
  },
  highway1: {
    position: 'absolute',
    width: 350,
    height: 4,
    backgroundColor: '#374151',
    top: '50%',
    left: '5%',
    transform: [{ rotate: '10deg' }],
  },
  highway2: {
    position: 'absolute',
    width: 250,
    height: 4,
    backgroundColor: '#374151',
    top: '30%',
    left: '40%',
    transform: [{ rotate: '-30deg' }],
  },
  localRoad1: {
    position: 'absolute',
    width: 150,
    height: 2,
    backgroundColor: '#6b7280',
    top: '25%',
    left: '20%',
    transform: [{ rotate: '45deg' }],
  },
  localRoad2: {
    position: 'absolute',
    width: 100,
    height: 2,
    backgroundColor: '#6b7280',
    top: '75%',
    left: '70%',
    transform: [{ rotate: '-45deg' }],
  },
  heatMapLayer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  heatCircle: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  realAnimalMarker: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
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
  realAnimalIcon: {
    fontSize: 14,
  },
  alertPulse: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(220, 38, 38, 0.3)',
    borderWidth: 2,
    borderColor: 'rgba(220, 38, 38, 0.5)',
  },
  userAccuracyCircle: {
    position: 'absolute',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  realUserMarker: {
    position: 'absolute',
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#3b82f6',
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  userPulseRing: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#3b82f6',
    opacity: 0.6,
  },
  cityLabel: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#d1d5db',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  cityText: {
    color: '#1f2937',
    fontSize: 10,
    fontWeight: '700',
  },
  mapControls: {
    position: 'absolute',
    right: 16,
    top: 16,
    flexDirection: 'column',
  },
  zoomBtn: {
    width: 40,
    height: 40,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  zoomText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#374151',
  },
  compass: {
    position: 'absolute',
    right: 16,
    bottom: 80,
    width: 32,
    height: 32,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  compassText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#dc2626',
  },
  scaleBar: {
    position: 'absolute',
    left: 16,
    bottom: 16,
    alignItems: 'center',
  },
  scaleLine: {
    width: 50,
    height: 2,
    backgroundColor: '#374151',
    marginBottom: 2,
  },
  scaleText: {
    fontSize: 10,
    color: '#374151',
    fontWeight: '600',
  },
  alertsPanel: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  alertsPanelTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 8,
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  alertIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  alertInfo: {
    flex: 1,
  },
  alertType: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1f2937',
  },
  alertTime: {
    fontSize: 10,
    color: '#6b7280',
    fontWeight: '500',
  },
  severityBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  severityText: {
    color: '#ffffff',
    fontSize: 8,
    fontWeight: '700',
  },
  controls: {
    flexDirection: 'row',
    backgroundColor: '#f8fafc',
    padding: 8,
  },
  controlBtn: {
    flex: 1,
    backgroundColor: '#3b82f6',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  controlText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  realMapContainer: {
    flex: 1,
    backgroundColor: '#e8f4f8',
    position: 'relative',
    overflow: 'hidden',
  },
  mapTiles: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  terrainLayer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#a7f3d0',
  },
  river1: {
    position: 'absolute',
    width: '60%',
    height: 8,
    backgroundColor: '#3b82f6',
    top: '30%',
    left: '10%',
    borderRadius: 4,
  },
  river2: {
    position: 'absolute',
    width: '40%',
    height: 6,
    backgroundColor: '#3b82f6',
    top: '70%',
    left: '30%',
    borderRadius: 3,
  },
  forest1: {
    position: 'absolute',
    width: '25%',
    height: '35%',
    backgroundColor: '#059669',
    top: '20%',
    left: '60%',
    borderRadius: 8,
  },
  forest2: {
    position: 'absolute',
    width: '30%',
    height: '25%',
    backgroundColor: '#047857',
    top: '60%',
    left: '10%',
    borderRadius: 6,
  },
  forest3: {
    position: 'absolute',
    width: '20%',
    height: '20%',
    backgroundColor: '#065f46',
    top: '10%',
    left: '20%',
    borderRadius: 4,
  },
  highway1: {
    position: 'absolute',
    width: '80%',
    height: 4,
    backgroundColor: '#374151',
    top: '50%',
    left: '10%',
  },
  highway2: {
    position: 'absolute',
    width: 4,
    height: '60%',
    backgroundColor: '#374151',
    top: '20%',
    left: '45%',
  },
  localRoad1: {
    position: 'absolute',
    width: '30%',
    height: 2,
    backgroundColor: '#6b7280',
    top: '25%',
    left: '15%',
  },
  localRoad2: {
    position: 'absolute',
    width: '25%',
    height: 2,
    backgroundColor: '#6b7280',
    top: '75%',
    left: '50%',
  },
  heatMapLayer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  heatCircle: {
    position: 'absolute',
    borderRadius: 30,
  },
  realAnimalMarker: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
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
  realAnimalIcon: {
    fontSize: 16,
  },
  alertPulse: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(220, 38, 38, 0.3)',
    top: -5,
    left: -5,
  },
  userAccuracyCircle: {
    position: 'absolute',
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.5)',
  },
  realUserMarker: {
    position: 'absolute',
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#3b82f6',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  userPulseRing: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#3b82f6',
    opacity: 0.6,
  },
  cityLabel: {
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  cityText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '600',
  },
  mapControls: {
    position: 'absolute',
    right: 16,
    top: 16,
    flexDirection: 'column',
  },
  zoomBtn: {
    width: 40,
    height: 40,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  zoomText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#374151',
  },
  compass: {
    position: 'absolute',
    right: 16,
    bottom: 80,
    width: 32,
    height: 32,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  compassText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#dc2626',
  },
  scaleBar: {
    position: 'absolute',
    left: 16,
    bottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  scaleLine: {
    width: 40,
    height: 2,
    backgroundColor: '#374151',
    marginRight: 4,
  },
  scaleText: {
    fontSize: 10,
    color: '#374151',
    fontWeight: '600',
  },
});