import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Card, Chip, GradientButton } from '../components/UI';
import { durations, ratios, styles as styleOptions } from '../constants';

export default function CreateScreen() {
  const [mode, setMode] = useState<'text' | 'image'>('text');
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Cinematic');
  const [duration, setDuration] = useState(10);
  const [ratio, setRatio] = useState<(typeof ratios)[number]>('16:9');
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
    if (!result.canceled) setImage(result.assets[0].uri);
  };
  const submit = () => {
    if (!prompt.trim() && mode === 'text') return Alert.alert('Add a prompt', 'Describe the video you want to create.');
    if (mode === 'image' && !image) return Alert.alert('Add an image', 'Choose an image to animate.');
    Alert.alert('Backend required', 'This frontend is ready. Connect a secure AI video API and generation endpoint before submitting jobs.');
  };

  return <SafeAreaView style={styles.safe}><ScrollView contentContainerStyle={styles.container}>
    <View style={styles.header}><Pressable onPress={() => router.back()}><Ionicons name="close" size={26} color="#FFF" /></Pressable><Text style={styles.title}>Create video</Text><View style={{ width: 26 }} /></View>
    <View style={styles.modeRow}><Chip label="Text to video" active={mode === 'text'} onPress={() => setMode('text')} /><Chip label="Image to video" active={mode === 'image'} onPress={() => setMode('image')} /></View>
    {mode === 'image' && <Pressable onPress={pickImage} style={styles.imagePicker}><Ionicons name={image ? 'checkmark-circle' : 'image-outline'} size={30} color="#A78BFA" /><Text style={styles.imagePickerText}>{image ? 'Image selected' : 'Choose an image'}</Text></Pressable>}
    <Text style={styles.label}>Prompt</Text><TextInput value={prompt} onChangeText={setPrompt} multiline placeholder="Describe the scene, camera motion, lighting..." placeholderTextColor="#666476" style={styles.prompt} />
    <Text style={styles.label}>Style</Text><View style={styles.wrap}>{styleOptions.map((item) => <Chip key={item} label={item} active={style === item} onPress={() => setStyle(item)} />)}</View>
    <Card style={styles.options}><Text style={styles.labelNoTop}>Duration</Text><View style={styles.wrap}>{durations.map((item) => <Chip key={item} label={`${item}s`} active={duration === item} onPress={() => setDuration(item)} />)}</View><Text style={styles.labelNoTop}>Aspect ratio</Text><View style={styles.wrap}>{ratios.map((item) => <Chip key={item} label={item} active={ratio === item} onPress={() => setRatio(item)} />)}</View></Card>
    <Card style={styles.voice}><View style={styles.voiceIcon}><Ionicons name="mic" size={21} color="#C4B5FD" /></View><View style={{ flex: 1 }}><Text style={styles.voiceTitle}>AI voice & narration</Text><Text style={styles.voiceCopy}>Narration will be available after backend setup.</Text></View><Ionicons name="chevron-forward" size={18} color="#77758A" /></Card>
    <GradientButton title="Generate video" onPress={submit} style={{ marginTop: 20 }} />
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#08070F' }, container: { paddingHorizontal: 20, paddingBottom: 40 }, header: { height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, title: { color: '#FFF', fontSize: 18, fontWeight: '800' }, modeRow: { flexDirection: 'row', gap: 8, marginBottom: 18 }, imagePicker: { height: 120, borderRadius: 18, borderWidth: 1, borderColor: '#37334A', borderStyle: 'dashed', backgroundColor: '#12111B', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }, imagePickerText: { color: '#C4B5FD', marginTop: 8, fontWeight: '700' }, label: { color: '#F3F2F7', fontWeight: '800', marginBottom: 10, marginTop: 4 }, labelNoTop: { color: '#F3F2F7', fontWeight: '800', marginBottom: 10, marginTop: 4 }, prompt: { minHeight: 130, backgroundColor: '#161521', borderRadius: 16, borderWidth: 1, borderColor: '#29263A', color: '#FFF', padding: 15, textAlignVertical: 'top', fontSize: 15, lineHeight: 21 }, wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 }, options: { padding: 16, marginTop: 8 }, voice: { padding: 14, flexDirection: 'row', alignItems: 'center', marginTop: 12 }, voiceIcon: { width: 42, height: 42, borderRadius: 12, backgroundColor: '#292247', alignItems: 'center', justifyContent: 'center', marginRight: 10 }, voiceTitle: { color: '#FFF', fontWeight: '800' }, voiceCopy: { color: '#858293', fontSize: 12, marginTop: 3 } });
