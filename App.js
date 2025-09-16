import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import LoginScreen from './src/screens/LoginScreen';
import RegistrationScreen from './src/screens/RegistrationScreen';
import VerificationScreen from './src/screens/VerificationScreen';
import HomeScreen from './src/screens/HomeScreen';
import MapScreen from './src/screens/MapScreen';
import AlertScreen from './src/screens/AlertScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import AuthorityDashboard from './src/screens/DashboardScreen';
import TouristDashboard from './src/screens/TouristDashboard';
import NationalDashboard from './src/screens/NationalDashboard';
import DigitalIDScreen from './src/screens/DigitalIDScreen';
import IncidentReportScreen from './src/screens/IncidentReportScreen';
import ChatSupportScreen from './src/screens/ChatSupportScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [userType, setUserType] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);

  const handleLogin = (type) => {
    setUserType(type);
    setIsLoggedIn(true);
  };

  const handleRegistrationComplete = (touristId) => {
    setShowRegistration(false);
    setCurrentScreen('Home');
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (showRegistration) {
    return <RegistrationScreen onComplete={handleRegistrationComplete} />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Home': return <HomeScreen />;
      case 'ID': return <DigitalIDScreen />;
      case 'Register': return <RegistrationScreen onComplete={handleRegistrationComplete} />;
      case 'Verify': return <VerificationScreen />;
      case 'Map': return <MapScreen />;
      case 'Dashboard': 
        return userType === 'authority' ? <AuthorityDashboard /> : <TouristDashboard />;
      case 'National': return <NationalDashboard />;
      case 'Alerts': return <AlertScreen />;
      case 'Report': return <IncidentReportScreen />;
      case 'Chat': return <ChatSupportScreen />;
      case 'Settings': return <SettingsScreen />;
      default: return <HomeScreen />;
    }
  };

  const NavButton = ({ title, icon, screen, isActive }) => (
    <TouchableOpacity 
      style={[styles.navButton, isActive && styles.activeNavButton]} 
      onPress={() => setCurrentScreen(screen)}
    >
      <Text style={[styles.navIcon, isActive && styles.activeNavIcon]}>{icon}</Text>
      <Text style={[styles.navText, isActive && styles.activeNavText]}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}> ResQ - NATIONAL SAFETY PLATFORM</Text>
        <Text style={styles.subtitle}>PAN-INDIA DIGITAL EMERGENCY ECOSYSTEM</Text>
        <View style={styles.userTypeContainer}>
          <Text style={styles.userType}>{userType === 'authority' ? '🏛️ AUTHORITY ACCESS' : '🎒 TOURIST ACCESS'}</Text>
          <TouchableOpacity style={styles.logoutButton} onPress={() => setIsLoggedIn(false)}>
            <Text style={styles.logoutText}>Switch User</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.collaboration}>Ministry of Tourism | Ministry of Home Affairs | State Police | NIC</Text>
      </View>

      {/* Screen Content */}
      <View style={styles.content}>
        {renderScreen()}
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <NavButton title="Home" icon="🏠" screen="Home" isActive={currentScreen === 'Home'} />
        {userType === 'tourist' && <NavButton title="Register" icon="🎫" screen="Register" isActive={currentScreen === 'Register'} />}
        {userType === 'authority' && <NavButton title="Verify" icon="🔍" screen="Verify" isActive={currentScreen === 'Verify'} />}
        <NavButton title="Map" icon="🗺️" screen="Map" isActive={currentScreen === 'Map'} />
        <NavButton title="Report" icon="📋" screen="Report" isActive={currentScreen === 'Report'} />
        <NavButton title="Chat" icon="💬" screen="Chat" isActive={currentScreen === 'Chat'} />
        <NavButton title={userType === 'authority' ? 'Control' : 'Dashboard'} icon="📊" screen="Dashboard" isActive={currentScreen === 'Dashboard'} />
        {userType === 'authority' && <NavButton title="National" icon="🇮🇳" screen="National" isActive={currentScreen === 'National'} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
    backgroundColor: '#1e40af',
    borderBottomWidth: 4,
    borderBottomColor: '#fbbf24',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    color: '#ffffff',
    letterSpacing: -0.8,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#dbeafe',
    marginTop: 8,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  pilot: {
    fontSize: 12,
    textAlign: 'center',
    color: '#34d399',
    marginTop: 4,
    fontWeight: '700',
  },
  userTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  userType: {
    fontSize: 13,
    color: '#fbbf24',
    fontWeight: '700',
    marginRight: 12,
  },
  logoutButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  logoutText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '600',
  },
  collaboration: {
    fontSize: 11,
    textAlign: 'center',
    color: '#bfdbfe',
    marginTop: 6,
    fontWeight: '500',
    fontStyle: 'italic',
  },
  content: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 12,
    marginHorizontal: 2,
  },
  activeNavButton: {
    backgroundColor: '#dbeafe',
    borderWidth: 2,
    borderColor: '#3b82f6',
  },
  navIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  activeNavIcon: {
    fontSize: 26,
  },
  navText: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  activeNavText: {
    color: '#1e40af',
    fontWeight: '800',
  },
});