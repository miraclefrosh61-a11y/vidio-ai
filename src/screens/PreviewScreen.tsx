import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function PreviewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SafeAreaView style={styles.safe}><View style={styles.header}><Pressable onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color="#FFF" /></Pressable><Text style={styles.title}>Video preview</Text><Pressable><Ionicons name="ellipsis-horizontal" size={24} color="#FFF" /></Pressable></View><View style={styles.preview}><LinearGradient colors={['#312E81', '#111827']} style={styles.previewInner}><Ionicons name="film-outline" size={64} color="#A78BFA" /><Text style={styles.previewText}>No rendered video</Text><Text style={styles.previewCopy}>Video job {id} is not available in the frontend demo.</Text></LinearGradient></View><Pressable onPress={() => {}} style={styles.download}><Ionicons name="download-outline" size={20} color="#FFF" /><Text style={styles.downloadText}>Download</Text></Pressable></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#08070F', paddingHorizontal: 20 }, header: { height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, title: { color: '#FFF', fontWeight: '800' }, preview: { width: '100%', aspectRatio: 16 / 9, borderRadius: 18, overflow: 'hidden', backgroundColor: '#161521' }, previewInner: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 }, previewText: { color: '#FFF', fontSize: 18, fontWeight: '800', marginTop: 12 }, previewCopy: { color: '#AAA7B8', textAlign: 'center', marginTop: 6 }, download: { height: 54, borderRadius: 14, backgroundColor: '#6D28D9', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8, marginTop: 16 }, downloadText: { color: '#FFF', fontWeight: '800' } });
