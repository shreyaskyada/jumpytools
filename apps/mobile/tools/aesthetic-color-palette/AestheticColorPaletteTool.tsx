import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useColorScheme } from 'nativewind';
import {
  useAestheticPalette,
  ROLE_LABELS,
  EXPORT_FORMATS,
  TOOL_METADATA,
  type PaletteAdjustments,
} from '@repo/engines/aesthetic-color-palette';

const STEPS: { key: keyof PaletteAdjustments; label: string; step: number }[] = [
  { key: 'warmth', label: 'Warmth', step: 20 },
  { key: 'lightness', label: 'Lightness', step: 5 },
  { key: 'saturation', label: 'Saturation', step: 10 },
];

export function AestheticColorPaletteTool() {
  const tool = useAestheticPalette();
  const { state } = tool;
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const c = {
    card: isDark ? '#111113' : '#ffffff',
    border: isDark ? '#27272a' : '#e4e4e7',
    text: isDark ? '#fafafa' : '#09090b',
    muted: isDark ? '#a1a1aa' : '#71717a',
    code: isDark ? '#18181b' : '#f4f4f5',
  };
  const card = { backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: 16, padding: 16, marginTop: 12 } as const;
  const { roles } = state;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: isDark ? '#0a0a0b' : '#f8f8f9' }}
      contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 56 }}
    >
      <Text style={{ fontSize: 26, fontWeight: '800', color: c.text }}>{TOOL_METADATA.title}</Text>
      <Text style={{ fontSize: 14, color: c.muted, marginTop: 4, marginBottom: 12 }}>{TOOL_METADATA.description}</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {tool.aesthetics.map((a) => {
          const active = a.id === state.aesthetic.id;
          return (
            <Pressable
              key={a.id}
              onPress={() => tool.selectAesthetic(a.id)}
              style={{ width: 112, borderWidth: active ? 2 : 1, borderColor: active ? c.text : c.border, borderRadius: 12, padding: 6 }}
            >
              <View style={{ flexDirection: 'row', height: 28, borderRadius: 6, overflow: 'hidden' }}>
                {a.colors.map((col) => (
                  <View key={col.role} style={{ flex: 1, backgroundColor: col.hex }} />
                ))}
              </View>
              <Text numberOfLines={1} style={{ color: c.text, fontSize: 11, fontWeight: '600', marginTop: 4 }}>
                {a.name}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Preview */}
      <View style={{ marginTop: 16, borderRadius: 16, padding: 16, backgroundColor: roles.background }}>
        <Text style={{ color: roles.text, fontSize: 20, fontWeight: '800' }}>{state.name}</Text>
        <Text style={{ color: roles.text, opacity: 0.8, marginTop: 2 }}>{state.aesthetic.tagline}</Text>
        <View style={{ backgroundColor: roles.surface, borderRadius: 12, padding: 12, marginTop: 12 }}>
          <View style={{ height: 6, width: 60, borderRadius: 3, backgroundColor: roles.highlight, marginBottom: 8 }} />
          <Text style={{ color: roles.text, fontSize: 13, lineHeight: 18 }}>{state.aesthetic.description}</Text>
          <View style={{ alignSelf: 'flex-start', backgroundColor: roles.accent, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 6, marginTop: 10 }}>
            <Text style={{ color: state.labelColor, fontWeight: '700' }}>Follow</Text>
          </View>
        </View>
      </View>

      <View style={card}>
        {state.colors.map((col) => (
          <View key={col.role} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 5 }}>
            <View style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: col.hex, borderWidth: 1, borderColor: c.border }} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: c.muted, fontSize: 10, fontWeight: '700' }}>{ROLE_LABELS[col.role].toUpperCase()}</Text>
              <Text style={{ color: c.text, fontSize: 13 }}>{col.name}</Text>
            </View>
            <Text selectable style={{ color: c.text, fontFamily: 'Menlo', fontSize: 13 }}>{col.hex}</Text>
          </View>
        ))}
      </View>

      <View style={card}>
        <Text style={{ color: c.text, fontWeight: '700', marginBottom: 6 }}>
          Contrast checks {state.failing ? `— ${state.failing} failing` : '— all pass'}
        </Text>
        {state.checks.map((ch) => (
          <View key={ch.id} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 }}>
            <Text style={{ color: c.muted, fontSize: 12, flex: 1 }}>{ch.label}</Text>
            <Text style={{ color: ch.passes ? '#059669' : '#e11d48', fontSize: 12, fontWeight: '700' }}>
              {ch.ratio.toFixed(2)}:1 {ch.passes ? ch.rating : 'Fail'}
            </Text>
          </View>
        ))}
        <Pressable
          onPress={() => tool.setAccessible(!state.accessible)}
          style={{ backgroundColor: state.accessible ? '#8b5cf6' : 'transparent', borderWidth: 1, borderColor: '#8b5cf6', borderRadius: 10, padding: 10, alignItems: 'center', marginTop: 8 }}
        >
          <Text style={{ color: state.accessible ? '#fff' : '#8b5cf6', fontWeight: '700' }}>
            {state.accessible ? 'Contrast fixed' : 'Fix contrast'}
          </Text>
        </Pressable>
      </View>

      <View style={card}>
        {STEPS.map((s) => (
          <View key={s.key} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 4 }}>
            <Text style={{ color: c.text, fontSize: 13 }}>
              {s.label}: {state.adjustments[s.key]}
            </Text>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {[-s.step, s.step].map((delta) => (
                <Pressable
                  key={delta}
                  onPress={() => tool.setAdjustment(s.key, state.adjustments[s.key] + delta)}
                  style={{ borderWidth: 1, borderColor: c.border, borderRadius: 8, width: 36, height: 32, alignItems: 'center', justifyContent: 'center' }}
                >
                  <Text style={{ color: c.text, fontWeight: '700' }}>{delta > 0 ? '+' : '−'}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ))}
        <Pressable onPress={tool.surprise} style={{ borderWidth: 1, borderColor: c.border, borderRadius: 10, padding: 10, alignItems: 'center', marginTop: 8 }}>
          <Text style={{ color: c.text, fontWeight: '600' }}>Surprise me</Text>
        </Pressable>
        <Pressable onPress={tool.resetAdjustments} style={{ padding: 8, alignItems: 'center' }}>
          <Text style={{ color: c.muted }}>Reset</Text>
        </Pressable>
      </View>

      <View style={card}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
          {EXPORT_FORMATS.map((f) => (
            <Pressable
              key={f.id}
              onPress={() => tool.setExportFormat(f.id)}
              style={{ borderWidth: 1, borderColor: state.exportFormat === f.id ? c.text : c.border, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 }}
            >
              <Text style={{ color: c.text, fontSize: 12 }}>{f.label}</Text>
            </Pressable>
          ))}
        </View>
        <Text selectable style={{ backgroundColor: c.code, color: c.text, fontFamily: 'Menlo', fontSize: 11, padding: 10, borderRadius: 8 }}>
          {state.exportCode}
        </Text>
      </View>
    </ScrollView>
  );
}

export default AestheticColorPaletteTool;
