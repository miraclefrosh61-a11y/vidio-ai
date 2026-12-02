import React from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { VideoProject } from '../types';

export default function VideoCard({ video }: { video: VideoProject }) {
  return (
    <Pressable style={styles.card} onPress={() => router.push(`/preview/${video.id}`)}>
      <ImageBackground source={{ uri: video.thumbnail }} style={styles.image} imageStyle={styles.imageRadius}>
        <LinearGradient colors={['transparent', 'rgba(8,7,15,.95)']} style={styles.overlay}>
          <View style={styles.statusRow}>
            <View style={[styles.status, video.status === 'ready' ? styles.ready : video.status === 'generating' ? styles.generating : styles.draft]}>
              <Text style={styles.statusText}>{video.status}</Text>
            </View>
            {video.status === 'ready' && <View style={styles.play}><Ionicons name="play" size={14} color="#FFF" /></View>}
          </View>
        </LinearGradient>
      </ImageBackground>
      <Text numberOfLines={1} style={styles.title}>{video.title}</Text>
      <Text style={styles.meta}>{video.style} · {video.duration}s · {video.aspectRatio}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '48.2%', marginBottom: 18 },
  image: { height: 170, justifyContent: 'flex-end' },
  imageRadius: { borderRadius: 16 },
  overlay: { height: 80, padding: 10, justifyContent: 'flex-end', borderRadius: 16 },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  status: { borderRadius: 999, paddingHorizontal: 8, paddingVertical: 4 },
  ready: { backgroundColor: '#22C55E' },
  generating: { backgroundColor: '#7C3AED' },
  draft: { backgroundColor: '#4B5563' },
  statusText: { color: '#FFF', fontSize: 10, fontWeight: '800', textTransform: 'capitalize' },
  play: { width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(255,255,255,.18)', alignItems: 'center', justifyContent: 'center' },
  title: { color: '#F7F7FA', fontWeight: '800', marginTop: 9, fontSize: 14 },
  meta: { color: '#858293', fontSize: 12, marginTop: 4 },
});
