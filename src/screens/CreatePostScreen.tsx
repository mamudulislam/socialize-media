import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../store/useThemeStore';
import { getThemeColors } from '../theme';

export default function CreatePostScreen() {
  const mode = useThemeStore((s) => s.mode);
  const colors = getThemeColors(mode);
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}> 
      <Text style={{ color: colors.text }}>Create Post (placeholder)</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 } });
