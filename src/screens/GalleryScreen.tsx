import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import VideoCard from '../components/VideoCard';
import { supabase } from '../lib/supabase';
import { useAuth } from '../auth/AuthProvider';
import type { VideoProject } from '../types';

export default function GalleryScreen() {
  const { user, configured } = useAuth();
  const [videos, setVideos] = useState<VideoProject[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!supabase || !user) {
        setVideos([]);
        setMessage(!configured ? 'Set up Supabase to sync your projects.' : 'Sign in to see your saved projects.');
        return;
      }
      setLoading(true);
      setMessage('');
      const { data, error } = await supabase.from('video_projects').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
      if (!active) return;
      if (error) setMessage(error.message.includes('does not exist') ? 'Apply the Supabase database schema from supabase/schema.sql to enable project storage.' : error.message);
      else setVideos((data ?? []) as VideoProject[]);
      setLoading(false);
    };
    load();
    return () => { active = false; };
  }, [user, configured]);

  return (
    <SafeAreaView style={styles.safe}><ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>My Videos</Text><Text style={styles.subtitle}>Your AI-created projects</Text>
      {loading ? <ActivityIndicator color="#A78BFA" style={{ marginTop: 30 }} /> : videos.length > 0 ? <View style={styles.grid}>{videos.map((video) => <VideoCard key={video.id} video={video} />)}</View> : <View style={styles.empty}><Text style={styles.emptyTitle}>No videos yet</Text><Text style={styles.emptyCopy}>{message || 'Created and uploaded videos will appear here.'}</Text></View>}
    </ScrollView></SafeAreaView>
  );
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#08070F' }, container: { padding: 20, minHeight: '100%' }, title: { color: '#FFF', fontSize: 28, fontWeight: '900' }, subtitle: { color: '#858293', marginTop: 4, marginBottom: 22 }, grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }, empty: { backgroundColor: '#11101A', borderWidth: 1, borderColor: '#29263A', borderRadius: 18, padding: 28, alignItems: 'center' }, emptyTitle: { color: '#FFF', fontWeight: '800' }, emptyCopy: { color: '#858293', marginTop: 6, textAlign: 'center', lineHeight: 19 } });
