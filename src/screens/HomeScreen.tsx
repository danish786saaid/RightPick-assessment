import React, { useMemo } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppShell } from '../components/common/AppShell';
import { LanguageToggle } from '../components/common/LanguageToggle';
import { useI18n } from '../i18n/LanguageContext';
import { colors, layout } from '../theme/colors';
import {
  bodyWeight,
  headingWeight,
  labelWeight,
  subtitleWeight,
  titleWeight,
} from '../theme/cjkTypography';
import { typography } from '../theme/typography';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

type IconName = React.ComponentProps<typeof Ionicons>['name'];

/**
 * Dashboard — full-width horizontal feature cards on dark clinical theme.
 * Copy is driven by i18n; CJK weights soften when lang === 'zh'.
 */
export function HomeScreen({ navigation }: Props) {
  const { width } = useWindowDimensions();
  const stacked = width < 640;
  const { t, lang } = useI18n();

  const options = useMemo(
    () =>
      [
        {
          id: 'TongueAnalysis' as const,
          title: t('module1Title'),
          description: t('module1Desc'),
          icon: 'camera-outline' as IconName,
          duration: t('module1Duration'),
          cta: t('startCheck'),
        },
        {
          id: 'SpeechPronunciation' as const,
          title: t('module2Title'),
          description: t('module2Desc'),
          icon: 'mic-outline' as IconName,
          duration: t('module2Duration'),
          cta: t('startCheck'),
        },
      ],
    [t]
  );

  return (
    <AppShell>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome banner */}
        <View style={styles.banner}>
          {/* Top-right decorative accent — hosts Ready badge + lang toggle */}
          <View style={styles.bannerAccent} pointerEvents="box-none">
            <View style={styles.accentCluster}>
              <View style={styles.livePill}>
                <View style={styles.liveDot} />
                <Text
                  style={[styles.liveText, lang === 'zh' && styles.cjkLabel]}
                >
                  {t('badgeReady')}
                </Text>
              </View>
              <LanguageToggle compact />
            </View>
          </View>

          <View style={styles.bannerTop}>
            <View style={styles.brandMark}>
              <Ionicons name="pulse" size={22} color={colors.primaryLight} />
            </View>
            {/* Spacer keeps brand mark left; accent cluster sits in glow */}
            <View style={styles.topRightSpacer} />
          </View>

          {t('headerTitle').startsWith(t('headerTag')) ? null : (
            <Text style={[styles.bannerEyebrow, labelWeight(lang)]}>
              {t('headerTag')}
            </Text>
          )}
          <Text style={[styles.bannerTitle, titleWeight(lang)]}>
            {t('headerTitle')}
          </Text>
          <Text style={[styles.bannerSubtitle, subtitleWeight(lang)]}>
            {t('headerSubtitle')}
          </Text>
        </View>

        <Text style={[styles.sectionLabel, labelWeight(lang)]}>
          {t('sectionTitle')}
        </Text>

        <View style={styles.list}>
          {options.map((option) => (
            <Pressable
              key={option.id}
              accessibilityRole="button"
              accessibilityLabel={option.title}
              onPress={() => navigation.navigate(option.id)}
              style={({ pressed }) => [
                styles.featureCard,
                stacked && styles.featureCardStacked,
                pressed && styles.featureCardPressed,
              ]}
            >
              <View style={styles.iconGlow}>
                <View style={styles.iconInner}>
                  <Ionicons
                    name={option.icon}
                    size={28}
                    color={colors.primaryLight}
                  />
                </View>
              </View>

              <View style={styles.featureBody}>
                <View style={styles.titleRow}>
                  <Text style={[styles.featureTitle, headingWeight(lang)]}>
                    {option.title}
                  </Text>
                  <View style={styles.timeBadge}>
                    <Ionicons
                      name="time-outline"
                      size={13}
                      color={colors.primaryLight}
                    />
                    <Text
                      style={[
                        styles.timeText,
                        lang === 'zh' && styles.cjkLabel,
                      ]}
                    >
                      {option.duration}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.featureDesc, bodyWeight(lang)]}>
                  {option.description}
                </Text>

                {stacked ? (
                  <View style={styles.stackedCta}>
                    <Text style={[styles.ctaLabel, headingWeight(lang)]}>
                      {option.cta}
                    </Text>
                  </View>
                ) : null}
              </View>

              {!stacked ? (
                <View style={styles.ctaBtn}>
                  <Text style={[styles.ctaLabel, headingWeight(lang)]}>
                    {option.cta}
                  </Text>
                </View>
              ) : null}
            </Pressable>
          ))}
        </View>

        <Text style={[styles.footerNote, bodyWeight(lang)]}>
          {t('footerNote')}
        </Text>
      </ScrollView>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: 20,
    paddingBottom: 40,
    flexGrow: 1,
  },
  banner: {
    backgroundColor: colors.surface,
    borderRadius: layout.radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 24,
    marginBottom: 28,
    overflow: 'hidden',
    position: 'relative',
  },
  /** Soft teal orb in the top-right — Ready + lang toggle live inside it */
  bannerAccent: {
    position: 'absolute',
    top: -36,
    right: -28,
    width: 168,
    height: 168,
    borderRadius: 84,
    backgroundColor: colors.primaryGlow,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 28,
    paddingRight: 12,
  },
  accentCluster: {
    alignItems: 'center',
    gap: 8,
    maxWidth: 120,
  },
  bannerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    zIndex: 1,
  },
  topRightSpacer: {
    width: 120,
    height: 44,
  },
  brandMark: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(72, 202, 228, 0.35)',
  },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(11, 19, 43, 0.55)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.45)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.success,
  },
  liveText: {
    ...typography.caption,
    color: colors.success,
    fontWeight: '700',
  },
  cjkLabel: {
    fontWeight: '600',
  },
  bannerEyebrow: {
    ...typography.label,
    color: colors.primaryLight,
    marginBottom: 6,
    zIndex: 1,
  },
  bannerTitle: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.6,
    color: colors.text,
    marginBottom: 8,
    zIndex: 1,
  },
  bannerSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    fontSize: 16,
    zIndex: 1,
  },
  sectionLabel: {
    ...typography.label,
    color: colors.textMuted,
    marginBottom: 12,
  },
  list: {
    gap: 14,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    backgroundColor: colors.surface,
    borderRadius: layout.radius,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 20,
    paddingHorizontal: 18,
  },
  featureCardStacked: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  featureCardPressed: {
    borderColor: colors.primary,
    backgroundColor: colors.surfaceElevated,
  },
  iconGlow: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primaryGlow,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  iconInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: 'rgba(72, 202, 228, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureBody: {
    flex: 1,
    gap: 8,
    minWidth: 0,
  },
  titleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
  },
  featureTitle: {
    ...typography.title,
    fontSize: 20,
    color: colors.text,
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primaryMuted,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  timeText: {
    ...typography.caption,
    color: colors.primaryLight,
    fontWeight: '700',
  },
  featureDesc: {
    ...typography.body,
    color: colors.textSecondary,
  },
  ctaBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
    alignSelf: 'center',
  },
  stackedCta: {
    marginTop: 6,
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    alignSelf: 'flex-start',
  },
  ctaLabel: {
    ...typography.subtitle,
    fontWeight: '800',
    color: colors.textOnPrimary,
    fontSize: 14,
  },
  footerNote: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 32,
  },
});
