import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { ArrowLeftRight } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import {
  useZodiacCompatibility,
  ZODIAC_SIGNS,
  ELEMENT_INFO,
  TOOL_METADATA,
  type SignId,
} from '@repo/engines/zodiac-compatibility';

const DIMENSIONS = [
  { key: 'love', label: 'Love', color: '#ec4899' },
  { key: 'friendship', label: 'Friendship', color: '#0ea5e9' },
  { key: 'communication', label: 'Communication', color: '#8b5cf6' },
  { key: 'longTerm', label: 'Long-term', color: '#10b981' },
] as const;

export function ZodiacCompatibilityTool() {
  const { state, setSign, swap } = useZodiacCompatibility();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const c = {
    card: isDark ? '#111113' : '#ffffff',
    border: isDark ? '#27272a' : '#e4e4e7',
    text: isDark ? '#fafafa' : '#09090b',
    muted: isDark ? '#a1a1aa' : '#71717a',
    track: isDark ? '#27272a' : '#f4f4f5',
  };
  const { result } = state;

  const picker = (slot: 'a' | 'b', value: SignId, label: string) => (
    <View style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: 16, padding: 14, marginBottom: 12 }}>
      <Text style={{ color: c.text, fontWeight: '700', marginBottom: 10 }}>{label}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {ZODIAC_SIGNS.map((s) => {
          const active = s.id === value;
          return (
            <Pressable
              key={s.id}
              onPress={() => setSign(slot, s.id)}
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              style={{
                width: '23%',
                alignItems: 'center',
                paddingVertical: 8,
                borderRadius: 10,
                borderWidth: 1,
                borderColor: active ? '#8b5cf6' : c.border,
                backgroundColor: active ? 'rgba(139,92,246,0.12)' : 'transparent',
              }}
            >
              <Text style={{ fontSize: 18, color: ELEMENT_INFO[s.element].color }}>{s.symbol}</Text>
              <Text style={{ fontSize: 10, color: active ? c.text : c.muted }}>{s.name}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: isDark ? '#0a0a0b' : '#f8f8f9' }}
      contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 56 }}
    >
      <Text style={{ fontSize: 26, fontWeight: '800', color: c.text }}>{TOOL_METADATA.title}</Text>
      <Text style={{ fontSize: 14, color: c.muted, marginTop: 4, marginBottom: 20 }}>{TOOL_METADATA.description}</Text>

      {picker('a', state.signA, 'First sign')}
      <Pressable onPress={swap} accessibilityLabel="Swap signs" style={{ alignSelf: 'center', padding: 8, marginBottom: 12 }}>
        <ArrowLeftRight size={20} color={c.muted} />
      </Pressable>
      {picker('b', state.signB, 'Second sign')}

      <View style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: 16, padding: 20, alignItems: 'center' }}>
        <Text style={{ color: c.muted, fontWeight: '600' }}>
          {result.a.name} × {result.b.name}
        </Text>
        <Text style={{ fontSize: 56, fontWeight: '900', color: c.text }}>{result.overall}%</Text>
        <Text style={{ fontSize: 18, fontWeight: '700', color: '#8b5cf6' }}>{result.tier}</Text>
        <Text style={{ color: c.muted, marginTop: 2 }}>
          {result.aspect.name} ({result.aspect.degrees}°)
        </Text>
        <View style={{ alignSelf: 'stretch', marginTop: 18, gap: 12 }}>
          {DIMENSIONS.map((d) => (
            <View key={d.key}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                <Text style={{ color: c.muted, fontSize: 12, fontWeight: '700' }}>{d.label}</Text>
                <Text style={{ color: c.text, fontSize: 12, fontWeight: '700' }}>{result.breakdown[d.key]}%</Text>
              </View>
              <View style={{ height: 8, borderRadius: 4, backgroundColor: c.track, overflow: 'hidden' }}>
                <View style={{ height: 8, width: `${result.breakdown[d.key]}%`, backgroundColor: d.color }} />
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: 16, padding: 16, marginTop: 12, gap: 10 }}>
        <Text style={{ color: c.text, fontWeight: '700' }}>How we calculated this</Text>
        {result.factors.map((f) => (
          <View key={f.label}>
            <Text style={{ color: c.text, fontSize: 13, fontWeight: '600' }}>
              {f.label} · {f.score}/100
            </Text>
            <Text style={{ color: c.muted, fontSize: 12, lineHeight: 17 }}>{f.explanation}</Text>
          </View>
        ))}
        <Text style={{ color: c.text, fontSize: 13, marginTop: 4 }}>
          <Text style={{ fontWeight: '700' }}>Tip: </Text>
          {result.tip}
        </Text>
      </View>

      <View style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: 16, padding: 16, marginTop: 12 }}>
        <Text style={{ color: c.text, fontWeight: '700', marginBottom: 8 }}>Best matches for {result.a.name}</Text>
        {state.ranking.map((m, i) => (
          <Pressable key={m.sign.id} onPress={() => setSign('b', m.sign.id)} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 }}>
            <Text style={{ color: c.text, fontSize: 13 }}>
              {i + 1}. {m.sign.symbol} {m.sign.name}
            </Text>
            <Text style={{ color: c.text, fontSize: 13, fontWeight: '700' }}>{m.overall}%</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

export default ZodiacCompatibilityTool;
