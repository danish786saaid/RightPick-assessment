import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import type { TongueAnalysisResult } from '../../types/analysis';

interface AnalysisResultCardProps {
  result: TongueAnalysisResult;
}

/**
 * Placeholder result UI for tongue analysis.
 * Swap copy / add charts when real findings arrive from the API.
 */
export function AnalysisResultCard({ result }: AnalysisResultCardProps) {
  const isNormal = result.verdict === 'normal';
  const tone = isNormal
    ? { bg: colors.successMuted, accent: colors.success, label: 'Normal' }
    : result.verdict === 'check_recommended'
      ? {
          bg: colors.warningMuted,
          accent: colors.warning,
          label: 'Check Recommended',
        }
      : {
          bg: colors.backgroundAlt,
          accent: colors.textSecondary,
          label: 'Inconclusive',
        };

  return (
    <View style={[styles.card, { backgroundColor: tone.bg }]}>
      <Text style={[styles.label, { color: tone.accent }]}>Result</Text>
      <Text style={styles.summary}>{result.summary}</Text>
      <Text style={styles.meta}>
        Confidence {(result.confidence * 100).toFixed(0)}% ·{' '}
        {new Date(result.analyzedAt).toLocaleTimeString()}
      </Text>
      {result.findings?.notes?.length ? (
        <View style={styles.notes}>
          {result.findings.notes.map((note) => (
            <Text key={note} style={styles.note}>
              • {note}
            </Text>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    gap: 6,
  },
  label: {
    ...typography.label,
  },
  summary: {
    ...typography.title,
    color: colors.text,
  },
  meta: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  notes: {
    marginTop: 8,
    gap: 4,
  },
  note: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
