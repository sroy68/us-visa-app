import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView } from 'react-native';

export default function App() {
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    const fetchSlots = async () => {
      try {
        const res = await fetch('https://usvisa-73i9.onrender.com/real-slots');
        const data = await res.json();
        setSlots(data.slots);
        
        // Phone notification
        if (data.slots.some(s => s.status === 'Available')) {
          Alert.alert('🎉 VISA SLOT LIVE!', `${data.slots[0].location} - ${data.slots[0].time}`);
        }
      } catch(e) { console.log(e); }
    };
    
    fetchSlots();
    const interval = setInterval(fetchSlots, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🎯 US Visa Slots LIVE</Text>
      {slots.map((slot, i) => (
        <View key={i} style={[styles.slot, slot.status === 'Available' && styles.available]}>
          <Text style={styles.location}>📍 {slot.location}</Text>
          <Text style={styles.time}>🕒 {slot.time} ({slot.date})</Text>
          <Text style={styles.status}>{slot.status}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', margin: 20, color: '#0d6efd' },
  slot: { padding: 20, margin: 10, borderRadius: 12, backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.1, elevation: 3 },
  available: { borderLeftWidth: 5, borderLeftColor: '#10B981' },
  location: { fontSize: 18, fontWeight: '600' },
  time: { fontSize: 16, color: '#666', marginTop: 5 },
  status: { fontSize: 16, fontWeight: 'bold', color: '#10B981', marginTop: 5 }
});
