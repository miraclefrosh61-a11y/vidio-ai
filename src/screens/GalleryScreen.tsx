import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import VideoCard from '../components/VideoCard';

export default function GalleryScreen() {
  return (
    <SafeAreaView style={styles.safe}><ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>My Videos</Text><Text style={styles.subtitle}>Your AI-created projects</Text>
      <View style={styles.empty}><Text style={styles.emptyTitle}>No videos yet</Text><Text style={styles.emptyCopy}>Created and uploaded videos will appear here.</Text></View>
    </ScrollView></SafeAreaView>
  );
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#08070F' }, container: { padding: 20, minHeight: '100%' }, title: { color: '#FFF', fontSize: 28, fontWeight: '900' }, subtitle: { color: '#858293', marginTop: 4, marginBottom: 22 }, empty: { backgroundColor: '#11101A', borderWidth: 1, borderColor: '#29263A', borderRadius: 18, padding: 28, alignItems: 'center' }, emptyTitle: { color: '#FFF', fontWeight: '800' }, emptyCopy: { color: '#858293', marginTop: 6, textAlign: 'center' } });
