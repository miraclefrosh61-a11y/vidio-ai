import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuth } from '../auth/AuthProvider';

export default function ProfileScreen() {
  const { user, configured, signOut } = useAuth();
  const items = [{ icon: 'person-outline', label: 'Account' }, { icon: 'notifications-outline', label: 'Notifications' }, { icon: 'shield-checkmark-outline', label: 'Privacy & security' }, { icon: 'help-circle-outline', label: 'Help & support' }];
  const handleSignOut = async () => {
    try { await signOut(); }
    catch (error) { Alert.alert('Could not sign out', error instanceof Error ? error.message : 'Please try again.'); }
  };
  return <SafeAreaView style={styles.safe}><ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.title}>Profile</Text>
    <Pressable onPress={() => !user && router.push('/auth')} style={styles.profile}><View style={styles.avatar}><Ionicons name="person" size={26} color="#C4B5FD" /></View><View style={{ flex: 1 }}><Text style={styles.name}>{user?.email ?? 'Guest creator'}</Text><Text style={styles.email}>{user ? 'Signed in' : configured ? 'Sign in to sync projects' : 'Configure Supabase to sign in'}</Text></View>{!user && <Ionicons name="chevron-forward" size={18} color="#77758A" />}</Pressable>
    {items.map((item) => <Pressable key={item.label} style={styles.item} onPress={() => item.label === 'Account' && !user ? router.push('/auth') : undefined}><View style={styles.itemIcon}><Ionicons name={item.icon as any} size={20} color="#A78BFA" /></View><Text style={styles.itemLabel}>{item.label}</Text><Ionicons name="chevron-forward" size={18} color="#77758A" /></Pressable>)}
    {user && <Pressable onPress={handleSignOut} style={styles.signOut}><Ionicons name="log-out-outline" size={20} color="#FCA5A5" /><Text style={styles.signOutText}>Sign out</Text></Pressable>}
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#08070F' }, container: { padding: 20 }, title: { color: '#FFF', fontSize: 28, fontWeight: '900', marginBottom: 20 }, profile: { backgroundColor: '#161521', borderRadius: 18, borderWidth: 1, borderColor: '#29263A', padding: 14, flexDirection: 'row', alignItems: 'center', marginBottom: 16 }, avatar: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#292247', alignItems: 'center', justifyContent: 'center', marginRight: 12 }, name: { color: '#FFF', fontSize: 16, fontWeight: '800' }, email: { color: '#858293', marginTop: 4 }, item: { height: 64, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1F1E2B' }, itemIcon: { width: 38, height: 38, borderRadius: 10, backgroundColor: '#211B34', alignItems: 'center', justifyContent: 'center', marginRight: 12 }, itemLabel: { color: '#E9E7EF', flex: 1, fontWeight: '700' }, signOut: { marginTop: 24, height: 52, borderRadius: 14, borderWidth: 1, borderColor: '#55303A', backgroundColor: '#21151D', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }, signOutText: { color: '#FCA5A5', fontWeight: '800' } });
