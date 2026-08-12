import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import type { SpeechPrompt } from '../../types/analysis';

interface PromptCardProps {
  prompt: SpeechPrompt;
  index: number;
  total: number;
}

/**
 * Shows the current word/phrase the patient should speak.
 */
export function PromptCard({ prompt, index, total }: PromptCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.step}>
        Prompt {index + 1} of {total}
      </Text>
      <Text style={styles.instruction}>Say:</Text>
      <Text style={styles.phrase}>“{prompt.phrase}”</Text>
      {prompt.phoneticHint ? (
        <Text style={styles.hint}>{prompt.phoneticHint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  step: {
    ...typography.label,
    color: colors.primary,
  },
  instruction: {
    ...typography.subtitle,
    color: colors.textSecondary,
  },
  phrase: {
    ...typography.hero,
    color: colors.text,
    textAlign: 'center',
  },
  hint: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 4,
  },
});
