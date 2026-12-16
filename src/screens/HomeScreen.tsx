import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomHeader } from '../components/CustomHeader';
import { useThemeStore } from '../store/useThemeStore';
import { getThemeColors, spacing } from '../theme';
import { useFeedStore } from '../store/useFeedStore';

export default function HomeScreen() {
  const mode = useThemeStore((s) => s.mode);
  const colors = getThemeColors(mode);
  const posts = useFeedStore((s) => s.posts);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}> 
      <CustomHeader title="VibeSocial" />
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg }}
        renderItem={() => null}
        ListEmptyComponent={<View />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
