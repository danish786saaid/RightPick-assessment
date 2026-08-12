import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import type { SpeechEvaluationResult } from '../../types/analysis';

interface EvaluationResultCardProps {
  result: SpeechEvaluationResult;
}

/**
 * Mock evaluation output — accuracy % + coaching feedback.
 */
export function EvaluationResultCard({ result }: EvaluationResultCardProps) {
  const tone =
    result.accuracyPercent >= 85
      ? { bg: colors.successMuted, accent: colors.success }
      : result.accuracyPercent >= 70
        ? { bg: colors.warningMuted, accent: colors.warning }
        : { bg: colors.dangerMuted, accent: colors.danger };

  return (
    <View style={[styles.card, { backgroundColor: tone.bg }]}>
      <Text style={[styles.label, { color: tone.accent }]}>Evaluation</Text>
      <Text style={styles.score}>{result.accuracyPercent}%</Text>
      <Text style={styles.scoreCaption}>Pronunciation accuracy</Text>
      <View style={styles.divider} />
      <Text style={styles.feedback}>{result.feedback}</Text>
      <Text style={styles.meta}>
        For “{result.phrase}” · {new Date(result.evaluatedAt).toLocaleTimeString()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 18,
    gap: 4,
  },
  label: {
    ...typography.label,
  },
  score: {
    fontSize: 40,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -1,
  },
  scoreCaption: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.08)',
    marginVertical: 10,
  },
  feedback: {
    ...typography.body,
    color: colors.text,
  },
  meta: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 6,
  },
});
