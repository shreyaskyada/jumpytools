import React from 'react';
import { View } from 'react-native';
import { useColorScheme } from 'nativewind';
import { RedFlagCheckerTool } from './RedFlagCheckerTool';

export default function RedFlagCheckerScreen() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? '#0f172a' : '#ffffff' }}>
      <RedFlagCheckerTool />
    </View>
  );
}
