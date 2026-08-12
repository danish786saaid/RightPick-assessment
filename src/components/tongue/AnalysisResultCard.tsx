import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, layout } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { useI18n } from '../../i18n/LanguageContext';
import type { TongueAnalysisResult } from '../../types/analysis';

interface AnalysisResultCardProps {
  result: TongueAnalysisResult;
}

export function AnalysisResultCard({ result }: AnalysisResultCardProps) {
  const { t } = useI18n();
  const isNormal = result.verdict === 'normal';
  const tone = isNormal
    ? { bg: colors.successMuted, accent: colors.success }
    : result.verdict === 'check_recommended'
      ? { bg: colors.warningMuted, accent: colors.warning }
      : { bg: colors.backgroundAlt, accent: colors.textSecondary };

  const summary = isNormal
    ? t('verdictNormal')
    : result.verdict === 'check_recommended'
      ? t('verdictCheck')
      : result.summary;

  const notes =
    result.findings?.notes?.map((note) => {
      // Map known English notes to translated keys when possible.
      if (note.includes('centered')) return t('noteCentered');
      if (note.includes('unilateral')) return t('noteNoWeakness');
      if (note.includes('deviation')) return t('noteDeviation');
      if (note.includes('clinician') || note.includes('review'))
        return t('noteReview');
      return note;
    }) ?? [];

  return (
    <View style={[styles.card, { backgroundColor: tone.bg }]}>
      <Text style={[styles.label, { color: tone.accent }]}>
        {t('resultLabel')}
      </Text>
      <Text style={styles.summary}>{summary}</Text>
      <Text style={styles.meta}>
        {t('confidenceLabel')} {(result.confidence * 100).toFixed(0)}% ·{' '}
        {new Date(result.analyzedAt).toLocaleTimeString()}
      </Text>
      {notes.length ? (
        <View style={styles.notes}>
          {notes.map((note) => (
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
    borderRadius: layout.radius,
    padding: 18,
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border,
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
