import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, layout } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { useI18n } from '../../i18n/LanguageContext';
import type { SpeechEvaluationResult } from '../../types/analysis';

interface EvaluationResultCardProps {
  result: SpeechEvaluationResult;
}

export function EvaluationResultCard({ result }: EvaluationResultCardProps) {
  const { t } = useI18n();
  const tone =
    result.accuracyPercent >= 85
      ? { bg: colors.successMuted, accent: colors.success }
      : result.accuracyPercent >= 70
        ? { bg: colors.warningMuted, accent: colors.warning }
        : { bg: colors.dangerMuted, accent: colors.danger };

  const feedback =
    result.accuracyPercent >= 90
      ? t('feedbackExcellent')
      : result.accuracyPercent >= 75
        ? t('feedbackGood')
        : t('feedbackPractice');

  return (
    <View style={[styles.card, { backgroundColor: tone.bg }]}>
      <Text style={[styles.label, { color: tone.accent }]}>
        {t('evaluationLabel')}
      </Text>
      <Text style={styles.score}>{result.accuracyPercent}%</Text>
      <Text style={styles.scoreCaption}>{t('accuracyCaption')}</Text>
      <View style={styles.divider} />
      <Text style={styles.feedback}>{feedback}</Text>
      <Text style={styles.meta}>
        “{result.phrase}” · {new Date(result.evaluatedAt).toLocaleTimeString()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: layout.radius,
    padding: 20,
    gap: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: {
    ...typography.label,
  },
  score: {
    fontSize: 44,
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
    backgroundColor: colors.border,
    marginVertical: 12,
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
