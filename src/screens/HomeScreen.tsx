import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

interface AssessmentOption {
  id: 'TongueAnalysis' | 'SpeechPronunciation';
  title: string;
  description: string;
  badge: string;
}

const OPTIONS: AssessmentOption[] = [
  {
    id: 'TongueAnalysis',
    title: 'Tongue Analysis',
    description:
      'Use the front camera with an oval guide to capture tongue posture for a mock motor assessment.',
    badge: 'Camera',
  },
  {
    id: 'SpeechPronunciation',
    title: 'Speech Pronunciation Test',
    description:
      'Record sample phrases and review mock accuracy scoring with coaching feedback.',
    badge: 'Microphone',
  },
];

/**
 * Main dashboard — entry point for assessment modules.
 */
export function HomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          eyebrow="RightPick Prototype"
          title="Stroke Assessment"
          subtitle="Choose a module to begin. Analysis and scoring are mocked — ready for ML API hooks."
        />

        <View style={styles.list}>
          {OPTIONS.map((option) => (
            <Pressable
              key={option.id}
              accessibilityRole="button"
              accessibilityLabel={option.title}
              onPress={() => navigation.navigate(option.id)}
              style={({ pressed }) => [
                styles.option,
                pressed && styles.optionPressed,
              ]}
            >
              <View style={styles.optionTop}>
                <Text style={styles.badge}>{option.badge}</Text>
              </View>
              <Text style={styles.optionTitle}>{option.title}</Text>
              <Text style={styles.optionBody}>{option.description}</Text>
              <Text style={styles.cta}>Open →</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.footerNote}>
          Clinical decision support prototype · Not for diagnostic use
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
  },
  list: {
    gap: 14,
  },
  option: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 8,
  },
  optionPressed: {
    backgroundColor: colors.primaryMuted,
    borderColor: colors.primaryLight,
  },
  optionTop: {
    flexDirection: 'row',
  },
  badge: {
    ...typography.label,
    color: colors.primaryDark,
    backgroundColor: colors.primaryMuted,
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  optionTitle: {
    ...typography.title,
    color: colors.text,
  },
  optionBody: {
    ...typography.body,
    color: colors.textSecondary,
  },
  cta: {
    ...typography.subtitle,
    color: colors.primary,
    marginTop: 4,
    fontWeight: '700',
  },
  footerNote: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 28,
  },
});
