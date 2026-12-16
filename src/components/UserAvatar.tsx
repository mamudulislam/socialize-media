import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import { getThemeColors } from '../theme';

type Props = {
  uri: string;
  size?: number;
  showOnline?: boolean;
};

export function UserAvatar({ uri, size = 40, showOnline }: Props) {
  const mode = useThemeStore((s) => s.mode);
  const colors = getThemeColors(mode);

  return (
    <View style={{ width: size, height: size }}>
      <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />
      {showOnline ? (
        <View
          style={[
            styles.online,
            {
              borderColor: colors.background,
              backgroundColor: colors.accent,
              right: 0,
              bottom: 0,
            },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  online: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
  },
});
