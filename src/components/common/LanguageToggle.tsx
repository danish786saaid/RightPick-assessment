import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { useI18n } from '../../i18n/LanguageContext';

interface LanguageToggleProps {
  /** Slightly tighter padding when nested inside the banner accent orb. */
  compact?: boolean;
}

/**
 * Compact EN | 繁 language toggle for header corners.
 */
export function LanguageToggle({ compact = false }: LanguageToggleProps) {
  const { lang, setLang, t } = useI18n();

  return (
    <View
      style={[styles.wrap, compact && styles.wrapCompact]}
      accessibilityRole="tablist"
    >
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: lang === 'en' }}
        accessibilityLabel={t('langEn')}
        onPress={() => setLang('en')}
        style={[styles.segment, lang === 'en' && styles.segmentActive]}
      >
        <Text style={[styles.text, lang === 'en' && styles.textActive]}>
          {t('langEn')}
        </Text>
      </Pressable>
      <Text style={styles.divider}>|</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: lang === 'zh' }}
        accessibilityLabel={t('langZh')}
        onPress={() => setLang('zh')}
        style={[styles.segment, lang === 'zh' && styles.segmentActive]}
      >
        <Text style={[styles.text, lang === 'zh' && styles.textActive]}>
          {t('langZh')}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(11, 19, 43, 0.55)',
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: 999,
    paddingHorizontal: 6,
    paddingVertical: 4,
    gap: 2,
  },
  wrapCompact: {
    paddingHorizontal: 4,
    paddingVertical: 3,
  },
  segment: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  segmentActive: {
    backgroundColor: colors.primaryMuted,
  },
  text: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textMuted,
  },
  textActive: {
    color: colors.primaryLight,
  },
  divider: {
    ...typography.caption,
    color: colors.textMuted,
    opacity: 0.5,
  },
});
