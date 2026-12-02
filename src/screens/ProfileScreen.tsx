import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const items = [{ icon: 'person-outline', label: 'Account' }, { icon: 'notifications-outline', label: 'Notifications' }, { icon: 'shield-checkmark-outline', label: 'Privacy & security' }, { icon: 'help-circle-outline', label: 'Help & support' }];
  return <SafeAreaView style={styles.safe}><ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.title}>Profile</Text>
    <Pressable onPress={() => router.push('/auth')} style={styles.profile}><View style={styles.avatar}><Ionicons name="person" size={26} color="#C4B5FD" /></View><View style={{ flex: 1 }}><Text style={styles.name}>Guest creator</Text><Text style={styles.email}>Sign in to sync projects</Text></View><Ionicons name="chevron-forward" size={18} color="#77758A" /></Pressable>
    {items.map((item) => <Pressable key={item.label} style={styles.item}><View style={styles.itemIcon}><Ionicons name={item.icon as any} size={20} color="#A78BFA" /></View><Text style={styles.itemLabel}>{item.label}</Text><Ionicons name="chevron-forward" size={18} color="#77758A" /></Pressable>)}
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#08070F' }, container: { padding: 20 }, title: { color: '#FFF', fontSize: 28, fontWeight: '900', marginBottom: 20 }, profile: { backgroundColor: '#161521', borderRadius: 18, borderWidth: 1, borderColor: '#29263A', padding: 14, flexDirection: 'row', alignItems: 'center', marginBottom: 16 }, avatar: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#292247', alignItems: 'center', justifyContent: 'center', marginRight: 12 }, name: { color: '#FFF', fontSize: 16, fontWeight: '800' }, email: { color: '#858293', marginTop: 4 }, item: { height: 64, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1F1E2B' }, itemIcon: { width: 38, height: 38, borderRadius: 10, backgroundColor: '#211B34', alignItems: 'center', justifyContent: 'center', marginRight: 12 }, itemLabel: { color: '#E9E7EF', flex: 1, fontWeight: '700' } });
