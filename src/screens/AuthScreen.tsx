import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { GradientButton } from '../components/UI';
import { useAuth } from '../auth/AuthProvider';

export default function AuthScreen() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { signIn, signUp, configured } = useAuth();

  const submit = async () => {
    if (!email.trim() || !password) return Alert.alert('Missing details', 'Enter your email and password.');
    if (password.length < 6) return Alert.alert('Password too short', 'Use at least 6 characters.');
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await signIn(email, password);
        router.replace('/(tabs)/home');
      } else {
        await signUp(email, password);
        Alert.alert('Check your email', 'If email confirmation is enabled in Supabase, verify your address before signing in.', [{ text: 'OK', onPress: () => setMode('login') }]);
      }
    } catch (error) {
      Alert.alert(mode === 'login' ? 'Sign in failed' : 'Registration failed', error instanceof Error ? error.message : 'Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return <LinearGradient colors={['#08070F', '#131024', '#08070F']} style={styles.safe}><SafeAreaView style={styles.safeInner}>
    <Pressable onPress={() => router.back()} style={styles.back}><Ionicons name="close" size={24} color="#FFF" /></Pressable>
    <View style={styles.logo}><Ionicons name="sparkles" size={26} color="#FFF" /></View><Text style={styles.brand}>VIDIO <Text style={{ color: '#A78BFA' }}>AI</Text></Text><Text style={styles.subtitle}>{mode === 'login' ? 'Welcome back' : 'Create your creator account'}</Text>
    {!configured && <View style={styles.notice}><Text style={styles.noticeText}>Connect your Supabase URL and public anon key in .env to enable authentication.</Text></View>}
    <View style={styles.form}><Text style={styles.label}>Email</Text><TextInput value={email} onChangeText={setEmail} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" placeholder="you@example.com" placeholderTextColor="#656276" style={styles.input} /><Text style={styles.label}>Password</Text><TextInput value={password} onChangeText={setPassword} secureTextEntry placeholder="At least 6 characters" placeholderTextColor="#656276" style={styles.input} /><GradientButton title={submitting ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'} onPress={submit} disabled={submitting || !configured} /></View>
    <Pressable onPress={() => setMode(mode === 'login' ? 'register' : 'login')} style={styles.switch}><Text style={styles.switchText}>{mode === 'login' ? 'New to Vidio AI? ' : 'Already have an account? '}<Text style={styles.switchLink}>{mode === 'login' ? 'Create account' : 'Sign in'}</Text></Text></Pressable>
  </SafeAreaView></LinearGradient>;
}
const styles = StyleSheet.create({ safe: { flex: 1 }, safeInner: { flex: 1, alignItems: 'center', padding: 22 }, back: { alignSelf: 'flex-end', width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }, logo: { width: 64, height: 64, borderRadius: 20, backgroundColor: '#6D28D9', alignItems: 'center', justifyContent: 'center', marginTop: 40 }, brand: { color: '#FFF', fontSize: 27, fontWeight: '900', marginTop: 14 }, subtitle: { color: '#AAA7B8', marginTop: 6 }, form: { width: '100%', marginTop: 36 }, label: { color: '#DDD9E7', fontWeight: '700', marginBottom: 8, marginTop: 10 }, input: { height: 54, backgroundColor: '#161521', borderWidth: 1, borderColor: '#29263A', borderRadius: 14, color: '#FFF', paddingHorizontal: 14, marginBottom: 10 }, notice: { backgroundColor: '#291F3F', borderColor: '#49346C', borderWidth: 1, padding: 12, borderRadius: 12, marginTop: 18 }, noticeText: { color: '#D8CCF5', lineHeight: 19, textAlign: 'center' }, switch: { marginTop: 22 }, switchText: { color: '#858293' }, switchLink: { color: '#A78BFA', fontWeight: '800' } });
