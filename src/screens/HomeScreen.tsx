import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const demoProjects = [
  { id: '1', title: 'Neon city awakening', prompt: 'A futuristic city', status: 'ready' as const, style: 'Cinematic', duration: 10, aspectRatio: '16:9' as const, thumbnail: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455', createdAt: '2026-11-28' },
  { id: '2', title: 'Dragon flight', prompt: 'A dragon over mountains', status: 'generating' as const, style: 'Anime', duration: 15, aspectRatio: '9:16' as const, thumbnail: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee', createdAt: '2026-11-27' },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}><View><Text style={styles.brand}>VIDIO <Text style={styles.ai}>AI</Text></Text><Text style={styles.greeting}>Turn imagination into video</Text></View><Pressable onPress={() => router.push('/auth')} style={styles.avatar}><Ionicons name="person" size={18} color="#C4B5FD" /></Pressable></View>
        <LinearGradient colors={['#4C1D95', '#1E1B4B']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
          <View style={styles.heroGlow} />
          <Text style={styles.kicker}>AI VIDEO STUDIO</Text>
          <Text style={styles.heroTitle}>Create stunning videos with AI</Text>
          <Text style={styles.heroCopy}>Describe a scene or upload an image. Vidio AI creates the first visual draft.</Text>
          <Pressable onPress={() => router.push('/create')} style={styles.heroButton}><Ionicons name="sparkles" size={18} color="#5B21B6" /><Text style={styles.heroButtonText}>Create video</Text></Pressable>
        </LinearGradient>
        <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Create with AI</Text><Ionicons name="chevron-forward" size={18} color="#77758A" /></View>
        <View style={styles.actions}>
          <Pressable onPress={() => router.push('/create')} style={styles.actionCard}><LinearGradient colors={['#312E81', '#1E1B4B']} style={styles.actionIcon}><Ionicons name="text" size={24} color="#C4B5FD" /></LinearGradient><Text style={styles.actionTitle}>Text to video</Text><Text style={styles.actionCopy}>Write a prompt</Text></Pressable>
          <Pressable onPress={() => router.push('/create')} style={styles.actionCard}><LinearGradient colors={['#3B2A68', '#241A43']} style={styles.actionIcon}><Ionicons name="image" size={24} color="#DDD6FE" /></LinearGradient><Text style={styles.actionTitle}>Image to video</Text><Text style={styles.actionCopy}>Animate an image</Text></Pressable>
        </View>
        <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Recent creations</Text><Pressable onPress={() => router.push('/(tabs)/gallery')}><Text style={styles.seeAll}>See all</Text></Pressable></View>
        <View style={styles.emptyCard}><View style={styles.emptyIcon}><Ionicons name="videocam" size={28} color="#A78BFA" /></View><Text style={styles.emptyTitle}>No rendered videos yet</Text><Text style={styles.emptyCopy}>Connect a secure AI provider to turn your prompts into finished videos.</Text></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#08070F' }, container: { paddingHorizontal: 20, paddingBottom: 40 },
  header: { height: 74, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, brand: { color: '#FFF', fontSize: 21, fontWeight: '900', letterSpacing: 0.5 }, ai: { color: '#A78BFA' }, greeting: { color: '#858293', marginTop: 3 },
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#211B34', borderWidth: 1, borderColor: '#3A3158', alignItems: 'center', justifyContent: 'center' },
  hero: { borderRadius: 24, minHeight: 238, padding: 22, overflow: 'hidden', borderWidth: 1, borderColor: '#5B4690' }, heroGlow: { position: 'absolute', width: 180, height: 180, borderRadius: 90, right: -55, top: -70, backgroundColor: '#7C3AED', opacity: 0.35 }, kicker: { color: '#C4B5FD', fontSize: 11, fontWeight: '900', letterSpacing: 1.8 }, heroTitle: { color: '#FFF', fontSize: 29, lineHeight: 35, fontWeight: '900', maxWidth: 300, marginTop: 12 }, heroCopy: { color: '#CCC7DB', lineHeight: 20, maxWidth: 330, marginTop: 9 }, heroButton: { backgroundColor: '#FFF', borderRadius: 12, height: 46, width: 155, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 18 }, heroButtonText: { color: '#201A31', fontWeight: '900' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 26, marginBottom: 12 }, sectionTitle: { color: '#F7F7FA', fontSize: 18, fontWeight: '800' }, seeAll: { color: '#A78BFA', fontWeight: '700' },
  actions: { flexDirection: 'row', gap: 12 }, actionCard: { flex: 1, backgroundColor: '#161521', borderWidth: 1, borderColor: '#29263A', borderRadius: 18, padding: 14 }, actionIcon: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 11 }, actionTitle: { color: '#F7F7FA', fontWeight: '800' }, actionCopy: { color: '#858293', fontSize: 12, marginTop: 4 },
  emptyCard: { backgroundColor: '#11101A', borderWidth: 1, borderColor: '#29263A', borderRadius: 18, padding: 22, alignItems: 'center' }, emptyIcon: { width: 54, height: 54, borderRadius: 27, backgroundColor: '#231D3A', alignItems: 'center', justifyContent: 'center' }, emptyTitle: { color: '#F7F7FA', fontWeight: '800', marginTop: 10 }, emptyCopy: { color: '#858293', textAlign: 'center', lineHeight: 18, marginTop: 6, maxWidth: 300 },
});
