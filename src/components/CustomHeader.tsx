import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import { getThemeColors, radius, spacing, typography } from '../theme';

type Props = {
  title?: string;
  right?: React.ReactNode;
};

export function CustomHeader({ title, right }: Props) {
  const mode = useThemeStore((s) => s.mode);
  const colors = getThemeColors(mode);

  return (
    <View style={[styles.container, { borderBottomColor: colors.border, backgroundColor: colors.background }]}> 
      <Text style={[styles.title, typography.h2, { color: colors.text }]}>{title}</Text>
      <View style={styles.right}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    letterSpacing: 0.2,
  },
  right: {
    minWidth: 32,
    alignItems: 'flex-end',
  },
});
