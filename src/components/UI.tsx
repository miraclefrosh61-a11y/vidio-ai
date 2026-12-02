import React, { ReactNode } from 'react';
import { Pressable, StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function GradientButton({ title, onPress, style, disabled = false }: { title: string; onPress: () => void; style?: StyleProp<ViewStyle>; disabled?: boolean }) {
  return (
    <Pressable onPress={onPress} disabled={disabled} style={({ pressed }) => [styles.pressable, style, pressed && { opacity: 0.85 }]}>
      <LinearGradient colors={disabled ? ['#3D3A52', '#343246'] : ['#8B5CF6', '#4F46E5']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradient}>
        <Text style={styles.text}>{title}</Text>
      </LinearGradient>
    </Pressable>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: { borderRadius: 14, overflow: 'hidden' },
  gradient: { minHeight: 54, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  text: { color: '#FFF', fontSize: 16, fontWeight: '800', letterSpacing: 0.2 },
  card: { backgroundColor: '#161521', borderRadius: 20, borderWidth: 1, borderColor: '#29263A' },
  chip: { borderRadius: 999, borderWidth: 1, borderColor: '#343145', backgroundColor: '#171622', paddingHorizontal: 14, paddingVertical: 10 },
  chipActive: { borderColor: '#8B5CF6', backgroundColor: '#33265A' },
  chipText: { color: '#AAA7B8', fontSize: 13, fontWeight: '700' },
  chipTextActive: { color: '#C4B5FD' },
});
