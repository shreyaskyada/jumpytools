import React from 'react';
import { View } from 'react-native';
import { useColorScheme } from 'nativewind';
import { ZodiacCompatibilityTool } from './ZodiacCompatibilityTool';

export default function ZodiacCompatibilityScreen() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? '#0f172a' : '#ffffff' }}>
      <ZodiacCompatibilityTool />
    </View>
  );
}
