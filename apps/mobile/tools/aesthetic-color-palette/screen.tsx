import React from 'react';
import { View } from 'react-native';
import { useColorScheme } from 'nativewind';
import { AestheticColorPaletteTool } from './AestheticColorPaletteTool';

export default function AestheticColorPaletteScreen() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? '#0f172a' : '#ffffff' }}>
      <AestheticColorPaletteTool />
    </View>
  );
}
