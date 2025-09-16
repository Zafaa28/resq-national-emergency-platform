import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';

export default function ChatSupportScreen() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm Forest Officer Rajesh from Kaziranga National Park. How can I help you today?",
      sender: 'officer',
      time: '10:30 AM',
      officer: 'Forest Officer Rajesh Kumar'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [connectedOfficer, setConnectedOfficer] = useState({
    name: 'Forest Officer Rajesh Kumar',
    department: 'Kaziranga National Park',
    badge: 'KNP-2024-156',
    status: 'ONLINE'
  });

  const autoResponses = [
    "I understand your concern. Let me check the current situation in your area.",
    "For immediate emergency, please call 112. I'm here to provide additional support.",
    "The elephant herd was last spotted 2km north of your location. Please maintain safe distance.",
    "Weather conditions are favorable for the next 4 hours. Safe to continue your journey.",
    "I've alerted the patrol team in your area. They will reach you in 15 minutes.",
    "Please share your exact location coordinates for better assistance.",
    "The forest department has issued a safety advisory for your region.",
    "All tourists in the area have been notified about the wildlife movement."
  ];

  const quickMessages = [
    "Need immediate help",
    "Animal spotted nearby", 
    "Lost in forest",
    "Weather emergency",
    "Medical assistance needed"
  ];

  useEffect(() => {
    // Simulate officer typing
    if (isTyping) {
      const timer = setTimeout(() => {
        const response = autoResponses[Math.floor(Math.random() * autoResponses.length)];
        const newMessage = {
          id: Date.now(),
          text: response,
          sender: 'officer',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          officer: connectedOfficer.name
        };
        setMessages(prev => [...prev, newMessage]);
        setIsTyping(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isTyping]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: text,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    
    // Simulate officer response
    setTimeout(() => {
      setIsTyping(true);
    }, 500);
  };

  const handleEmergencyCall = () => {
    Alert.alert(
      '🚨 EMERGENCY CALL',
      'Connecting to emergency services...\n\n• Forest Department: Connected\n• Local Police: Standby\n• Medical Team: Alerted\n\nOfficer will stay on chat during emergency response.',
      [{ text: 'CALL INITIATED' }]
    );
  };

  const handleLocationShare = () => {
    const locationMessage = {
      id: Date.now(),
      text: "📍 Location shared: Kaziranga National Park, Sector 4\nCoordinates: 26.5775°N, 93.1717°E\nNearest Checkpoint: 800m",
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isLocation: true
    };
    setMessages(prev => [...prev, locationMessage]);
    
    setTimeout(() => {
      setIsTyping(true);
    }, 500);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.officerInfo}>
          <View style={styles.officerAvatar}>
            <Text style={styles.avatarText}>👮</Text>
          </View>
          <View style={styles.officerDetails}>
            <Text style={styles.officerName}>{connectedOfficer.name}</Text>
            <Text style={styles.officerDept}>{connectedOfficer.department}</Text>
            <View style={styles.statusRow}>
              <View style={[styles.statusDot, { backgroundColor: '#10b981' }]} />
              <Text style={styles.statusText}>{connectedOfficer.status}</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.emergencyBtn} onPress={handleEmergencyCall}>
          <Text style={styles.emergencyText}>🚨 EMERGENCY</Text>
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
        {messages.map((message) => (
          <View key={message.id} style={[
            styles.messageWrapper,
            message.sender === 'user' ? styles.userMessageWrapper : styles.officerMessageWrapper
          ]}>
            <View style={[
              styles.messageBubble,
              message.sender === 'user' ? styles.userMessage : styles.officerMessage,
              message.isLocation && styles.locationMessage
            ]}>
              <Text style={[
                styles.messageText,
                message.sender === 'user' ? styles.userMessageText : styles.officerMessageText
              ]}>
                {message.text}
              </Text>
              <Text style={[
                styles.messageTime,
                message.sender === 'user' ? styles.userMessageTime : styles.officerMessageTime
              ]}>
                {message.time}
              </Text>
            </View>
          </View>
        ))}
        
        {isTyping && (
          <View style={styles.typingIndicator}>
            <Text style={styles.typingText}>Forest Officer is typing...</Text>
            <View style={styles.typingDots}>
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
          </View>
        )}
      </ScrollView>

      {/* Quick Messages */}
      <View style={styles.quickMessagesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {quickMessages.map((msg, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.quickMessageBtn}
              onPress={() => sendMessage(msg)}
            >
              <Text style={styles.quickMessageText}>{msg}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.locationBtn} onPress={handleLocationShare}>
          <Text style={styles.locationBtnText}>📍</Text>
        </TouchableOpacity>
        
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type your message..."
          multiline
          maxLength={500}
        />
        
        <TouchableOpacity 
          style={[styles.sendBtn, { opacity: inputText.trim() ? 1 : 0.5 }]}
          onPress={() => sendMessage(inputText)}
          disabled={!inputText.trim()}
        >
          <Text style={styles.sendBtnText}>➤</Text>
        </TouchableOpacity>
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
    backgroundColor: '#1e40af',
    padding: 16,
    paddingTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  officerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  officerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 24,
  },
  officerDetails: {
    flex: 1,
  },
  officerName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#ffffff',
  },
  officerDept: {
    fontSize: 12,
    color: '#dbeafe',
    fontWeight: '500',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    color: '#10b981',
    fontWeight: '700',
  },
  emergencyBtn: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  emergencyText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
  },
  messagesContainer: {
    flex: 1,
    padding: 16,
  },
  messageWrapper: {
    marginBottom: 12,
  },
  userMessageWrapper: {
    alignItems: 'flex-end',
  },
  officerMessageWrapper: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
  },
  userMessage: {
    backgroundColor: '#3b82f6',
    borderBottomRightRadius: 4,
  },
  officerMessage: {
    backgroundColor: '#ffffff',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  locationMessage: {
    backgroundColor: '#10b981',
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  userMessageText: {
    color: '#ffffff',
    fontWeight: '500',
  },
  officerMessageText: {
    color: '#1f2937',
    fontWeight: '500',
  },
  messageTime: {
    fontSize: 10,
    marginTop: 4,
    fontWeight: '500',
  },
  userMessageTime: {
    color: '#dbeafe',
    textAlign: 'right',
  },
  officerMessageTime: {
    color: '#9ca3af',
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  typingText: {
    fontSize: 12,
    color: '#6b7280',
    fontStyle: 'italic',
    marginRight: 8,
  },
  typingDots: {
    flexDirection: 'row',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#6b7280',
    marginHorizontal: 1,
  },
  quickMessagesContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  quickMessageBtn: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  quickMessageText: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 16,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  locationBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  locationBtnText: {
    fontSize: 18,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    maxHeight: 100,
    marginRight: 8,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendBtnText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
});