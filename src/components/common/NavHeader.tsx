import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, layout } from '../../theme/colors';
import { headingWeight, subtitleWeight } from '../../theme/cjkTypography';
import { typography } from '../../theme/typography';
import { LanguageToggle } from './LanguageToggle';
import { useI18n } from '../../i18n/LanguageContext';

interface NavHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  /** Show EN | 繁 toggle on the right (default true). */
  showLangToggle?: boolean;
}

/**
 * Dark in-app navigation header with optional language toggle.
 */
export function NavHeader({
  title,
  subtitle,
  showBack = true,
  showLangToggle = true,
}: NavHeaderProps) {
  const navigation = useNavigation();
  const { t, lang } = useI18n();
  const canGoBack = showBack && navigation.canGoBack();

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {canGoBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('goBack')}
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [styles.backBtn, pressed && styles.pressed]}
            hitSlop={8}
          >
            <Ionicons name="chevron-back" size={22} color={colors.primaryLight} />
          </Pressable>
        ) : (
          <View style={styles.sideSlot} />
        )}
        <View style={styles.titles}>
          <Text style={[styles.title, headingWeight(lang)]} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text
              style={[styles.subtitle, subtitleWeight(lang)]}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
        <View style={styles.sideSlot}>
          {showLangToggle ? <LanguageToggle /> : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: 4,
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sideSlot: {
    minWidth: 40,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  titles: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    ...typography.subtitle,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  pressed: {
    opacity: 0.75,
  },
});
