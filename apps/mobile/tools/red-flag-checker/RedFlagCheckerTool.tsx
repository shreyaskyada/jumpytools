import React from 'react';
import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { useColorScheme } from 'nativewind';
import {
  useRedFlagChecker,
  EXAMPLE_PROMPTS,
  SUPPORT_RESOURCES,
  TOOL_METADATA,
  MAX_INPUT_LENGTH,
  type Verdict,
} from '@repo/engines/red-flag-checker';

const VERDICT: Record<Verdict, { emoji: string; label: string; color: string }> = {
  red: { emoji: '🚩', label: 'Red flag', color: '#e11d48' },
  green: { emoji: '💚', label: 'Green flag', color: '#059669' },
  depends: { emoji: '🟡', label: 'It depends', color: '#d97706' },
};

export function RedFlagCheckerTool() {
  const tool = useRedFlagChecker();
  const { state } = tool;
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const c = {
    card: isDark ? '#111113' : '#ffffff',
    border: isDark ? '#27272a' : '#e4e4e7',
    text: isDark ? '#fafafa' : '#09090b',
    muted: isDark ? '#a1a1aa' : '#71717a',
    input: isDark ? '#18181b' : '#f4f4f5',
  };
  const card = { backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: 16, padding: 16, marginTop: 12 } as const;
  const match = state.result?.match;
  const quiz = state.quiz;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: isDark ? '#0a0a0b' : '#f8f8f9' }}
      contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 56 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={{ fontSize: 26, fontWeight: '800', color: c.text }}>{TOOL_METADATA.title}</Text>
      <Text style={{ fontSize: 14, color: c.muted, marginTop: 4, marginBottom: 16 }}>{TOOL_METADATA.description}</Text>

      <View style={{ flexDirection: 'row', gap: 8 }}>
        {(['check', 'quiz'] as const).map((m) => (
          <Pressable
            key={m}
            onPress={() => tool.setMode(m)}
            style={{ flex: 1, padding: 10, borderRadius: 10, borderWidth: 1, borderColor: state.mode === m ? '#8b5cf6' : c.border, alignItems: 'center' }}
          >
            <Text style={{ color: c.text, fontWeight: state.mode === m ? '700' : '500' }}>{m === 'check' ? 'Check a behavior' : 'Quiz mode'}</Text>
          </Pressable>
        ))}
      </View>

      {state.mode === 'check' ? (
        <>
          <View style={card}>
            <TextInput
              value={state.input}
              onChangeText={tool.setInput}
              onSubmitEditing={() => tool.check()}
              maxLength={MAX_INPUT_LENGTH}
              placeholder="e.g. checks my phone when I’m asleep"
              placeholderTextColor={c.muted}
              returnKeyType="search"
              style={{ backgroundColor: c.input, color: c.text, borderRadius: 10, padding: 12, fontSize: 15 }}
            />
            {state.error && <Text style={{ color: '#e11d48', fontSize: 12, marginTop: 6 }}>{state.error}</Text>}
            <Pressable onPress={() => tool.check()} style={{ backgroundColor: '#8b5cf6', borderRadius: 10, padding: 12, alignItems: 'center', marginTop: 10 }}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>Check</Text>
            </Pressable>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
              {EXAMPLE_PROMPTS.map((p) => (
                <Pressable key={p} onPress={() => tool.check(p)} style={{ borderWidth: 1, borderColor: c.border, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 }}>
                  <Text style={{ color: c.muted, fontSize: 12 }}>{p}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          {state.result && (
            <View style={[card, match ? { borderColor: VERDICT[match.verdict].color } : null]}>
              {match ? (
                <>
                  <Text style={{ fontSize: 22, fontWeight: '900', color: VERDICT[match.verdict].color }}>
                    {VERDICT[match.verdict].emoji} {state.result.negatedGreen ? 'Opposite of a green flag' : VERDICT[match.verdict].label}
                  </Text>
                  <Text style={{ color: c.text, fontWeight: '700', marginTop: 4 }}>{match.behavior}</Text>
                  <Text style={{ color: c.text, fontWeight: '700', marginTop: 12 }}>Why</Text>
                  <Text style={{ color: c.muted, lineHeight: 19 }}>{match.why}</Text>
                  <Text style={{ color: c.text, fontWeight: '700', marginTop: 10 }}>What to do</Text>
                  <Text style={{ color: c.muted, lineHeight: 19 }}>{match.whatToDo}</Text>
                  <Pressable onPress={() => tool.addToScan(match)} style={{ borderWidth: 1, borderColor: c.border, borderRadius: 10, padding: 10, alignItems: 'center', marginTop: 12 }}>
                    <Text style={{ color: c.text, fontWeight: '600' }}>
                      {state.scan.some((e) => e.id === match.id) ? 'In your scan ✓' : '+ Add to scan'}
                    </Text>
                  </Pressable>
                  {match.safety && (
                    <View style={{ marginTop: 12, gap: 4 }}>
                      {SUPPORT_RESOURCES.map((r) => (
                        <Text key={r.label} style={{ color: c.text, fontSize: 12 }}>
                          <Text style={{ fontWeight: '700' }}>{r.label}: </Text>
                          {r.detail}
                        </Text>
                      ))}
                    </View>
                  )}
                </>
              ) : (
                <>
                  <Text style={{ color: c.text, fontWeight: '700' }}>No close match for “{state.result.input}”.</Text>
                  {state.result.alternatives.map((e) => (
                    <Pressable key={e.id} onPress={() => tool.pickEntry(e)} style={{ paddingVertical: 6 }}>
                      <Text style={{ color: c.muted }}>
                        {VERDICT[e.verdict].emoji} {e.behavior}
                      </Text>
                    </Pressable>
                  ))}
                </>
              )}
            </View>
          )}

          <View style={card}>
            <Text style={{ color: c.text, fontWeight: '700' }}>Your scan ({state.scan.length})</Text>
            <Text style={{ color: c.muted, fontSize: 12, marginTop: 4 }}>
              🚩 {state.summary.red} · 🟡 {state.summary.depends} · 💚 {state.summary.green}
            </Text>
            <Text style={{ color: c.text, fontWeight: '700', marginTop: 8 }}>{state.summary.title}</Text>
            <Text style={{ color: c.muted, fontSize: 13, lineHeight: 18 }}>{state.summary.message}</Text>
            {state.scan.map((e) => (
              <Pressable key={e.id} onPress={() => tool.removeFromScan(e.id)} style={{ paddingVertical: 5 }}>
                <Text style={{ color: c.text, fontSize: 13 }}>
                  {VERDICT[e.verdict].emoji} {e.behavior} ✕
                </Text>
              </Pressable>
            ))}
          </View>
        </>
      ) : (
        <View style={card}>
          {quiz.done || !quiz.card ? (
            <View style={{ alignItems: 'center', gap: 6 }}>
              <Text style={{ fontSize: 40, fontWeight: '900', color: c.text }}>
                {quiz.correct}/{quiz.deck.length}
              </Text>
              <Text style={{ fontSize: 18, fontWeight: '700', color: '#8b5cf6' }}>{quiz.rank.title}</Text>
              <Text style={{ color: c.muted, textAlign: 'center' }}>{quiz.rank.message}</Text>
              <Pressable onPress={tool.restartQuiz} style={{ backgroundColor: '#8b5cf6', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 10, marginTop: 8 }}>
                <Text style={{ color: '#fff', fontWeight: '700' }}>Play again</Text>
              </Pressable>
            </View>
          ) : (
            <>
              <Text style={{ color: c.muted, fontSize: 12 }}>
                Card {quiz.index + 1} of {quiz.deck.length} · Streak {quiz.streak} · Score {quiz.correct}
              </Text>
              <Text style={{ color: c.text, fontSize: 20, fontWeight: '700', textAlign: 'center', marginVertical: 24 }}>“{quiz.card.behavior}”</Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {(['red', 'depends', 'green'] as const).map((v) => (
                  <Pressable
                    key={v}
                    disabled={!!quiz.guess}
                    onPress={() => tool.answer(v)}
                    style={{
                      flex: 1,
                      borderWidth: 2,
                      borderColor: VERDICT[v].color,
                      borderRadius: 12,
                      paddingVertical: 10,
                      alignItems: 'center',
                      opacity: quiz.guess && v !== quiz.card?.verdict ? 0.4 : 1,
                    }}
                  >
                    <Text style={{ fontSize: 20 }}>{VERDICT[v].emoji}</Text>
                    <Text style={{ color: VERDICT[v].color, fontWeight: '700', fontSize: 12 }}>{VERDICT[v].label}</Text>
                  </Pressable>
                ))}
              </View>
              {quiz.guess && (
                <View style={{ marginTop: 14 }}>
                  <Text style={{ color: c.text, fontWeight: '700' }}>
                    {quiz.guess === quiz.card.verdict ? '✅ Correct!' : `❌ It’s ${VERDICT[quiz.card.verdict].label.toLowerCase()}.`}
                  </Text>
                  <Text style={{ color: c.muted, marginTop: 4, lineHeight: 19 }}>{quiz.card.why}</Text>
                  <Pressable onPress={tool.nextCard} style={{ backgroundColor: '#8b5cf6', borderRadius: 10, padding: 10, alignItems: 'center', marginTop: 10 }}>
                    <Text style={{ color: '#fff', fontWeight: '700' }}>Next</Text>
                  </Pressable>
                </View>
              )}
            </>
          )}
        </View>
      )}
    </ScrollView>
  );
}

export default RedFlagCheckerTool;
