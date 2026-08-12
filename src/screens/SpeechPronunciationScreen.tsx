import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Audio } from 'expo-av';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppShell } from '../components/common/AppShell';
import { NavHeader } from '../components/common/NavHeader';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { Card } from '../components/common/Card';
import { RecordButton } from '../components/speech/RecordButton';
import { WaveformPlaceholder } from '../components/speech/WaveformPlaceholder';
import { EvaluationResultCard } from '../components/speech/EvaluationResultCard';
import { SPEECH_PROMPTS } from '../constants/speechPrompts';
import { evaluateSpeechMock } from '../services/speechEvaluation';
import { useI18n } from '../i18n/LanguageContext';
import { colors, layout } from '../theme/colors';
import { typography } from '../theme/typography';
import type { SpeechEvaluationResult } from '../types/analysis';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SpeechPronunciation'>;

type EvalPhase = 'idle' | 'recording' | 'evaluating' | 'done';

/**
 * Speech Pronunciation — unified prompt + recorder card.
 */
export function SpeechPronunciationScreen(_props: Props) {
  const [promptIndex, setPromptIndex] = useState(0);
  const [phase, setPhase] = useState<EvalPhase>('idle');
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(
    null
  );
  const [result, setResult] = useState<SpeechEvaluationResult | null>(null);
  const recordingRef = useRef<Audio.Recording | null>(null);
  const { t } = useI18n();

  const prompt = SPEECH_PROMPTS[promptIndex];
  const isRecording = phase === 'recording';
  const isEvaluating = phase === 'evaluating';

  useEffect(() => {
    void Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    });

    return () => {
      const active = recordingRef.current;
      if (active) {
        void active.stopAndUnloadAsync().catch(() => undefined);
        recordingRef.current = null;
      }
    };
  }, []);

  const ensureMicPermission = useCallback(async (): Promise<boolean> => {
    const current = await Audio.getPermissionsAsync();
    if (current.granted) {
      setPermissionGranted(true);
      return true;
    }

    const requested = await Audio.requestPermissionsAsync();
    setPermissionGranted(requested.granted);
    if (!requested.granted) {
      Alert.alert(t('micRequired'), t('micRequiredBody'));
    }
    return requested.granted;
  }, [t]);

  const startRecording = useCallback(async () => {
    const ok = await ensureMicPermission();
    if (!ok) return;

    try {
      setResult(null);
      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      recordingRef.current = recording;
      setPhase('recording');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Could not start recording';
      Alert.alert(t('recordingError'), message);
      setPhase('idle');
    }
  }, [ensureMicPermission, t]);

  const stopAndEvaluate = useCallback(async () => {
    const recording = recordingRef.current;
    if (!recording) {
      setPhase('idle');
      return;
    }

    try {
      setPhase('evaluating');
      const status = await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      recordingRef.current = null;

      const evaluation = await evaluateSpeechMock({
        uri: uri ?? 'mock://speech-recording-placeholder',
        durationMillis: status.durationMillis ?? null,
        prompt,
      });

      setResult(evaluation);
      setPhase('done');
    } catch (error) {
      recordingRef.current = null;
      const message =
        error instanceof Error ? error.message : 'Evaluation failed';
      Alert.alert(t('evaluationError'), message);
      setPhase('idle');
    }
  }, [prompt, t]);

  const handleRecordPress = useCallback(() => {
    if (isEvaluating) return;
    if (isRecording) {
      void stopAndEvaluate();
    } else {
      void startRecording();
    }
  }, [isEvaluating, isRecording, startRecording, stopAndEvaluate]);

  const handleNextPrompt = useCallback(() => {
    if (isRecording || isEvaluating) return;
    setResult(null);
    setPhase('idle');
    setPromptIndex((i) => (i + 1) % SPEECH_PROMPTS.length);
  }, [isEvaluating, isRecording]);

  return (
    <AppShell>
      <NavHeader
        title={t('speechNavTitle')}
        subtitle={t('speechNavSubtitle')}
      />

      <View style={styles.body}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Card style={styles.unifiedCard}>
            <View style={styles.promptBlock}>
              <Text style={styles.step}>
                {t('promptOf', {
                  current: promptIndex + 1,
                  total: SPEECH_PROMPTS.length,
                })}
              </Text>
              <Text style={styles.sayLabel}>{t('sayLabel')}</Text>
              <Text style={styles.phrase}>{prompt.phrase}</Text>
              {prompt.phoneticHint ? (
                <Text style={styles.hint}>{prompt.phoneticHint}</Text>
              ) : null}
            </View>

            <View style={styles.divider} />

            <WaveformPlaceholder active={isRecording} />

            <View style={styles.recorderBlock}>
              <RecordButton
                isRecording={isRecording}
                disabled={isEvaluating}
                onPress={handleRecordPress}
              />
              {permissionGranted === false ? (
                <Text style={styles.permissionNote}>{t('micDenied')}</Text>
              ) : null}
            </View>

            {isEvaluating ? (
              <View style={styles.evaluating}>
                <ActivityIndicator color={colors.primaryLight} />
                <Text style={styles.evaluatingText}>{t('evaluating')}</Text>
              </View>
            ) : null}
          </Card>

          {result ? <EvaluationResultCard result={result} /> : null}
        </ScrollView>

        <View style={styles.footer}>
          <PrimaryButton
            label={t('nextPhrase')}
            onPress={handleNextPrompt}
            disabled={isRecording || isEvaluating}
          />
        </View>
      </View>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: 16,
    paddingBottom: 20,
    gap: 16,
    flexGrow: 1,
  },
  unifiedCard: {
    gap: 22,
    paddingVertical: 28,
    paddingHorizontal: 22,
  },
  promptBlock: {
    alignItems: 'center',
    gap: 8,
  },
  step: {
    ...typography.label,
    color: colors.primaryLight,
    backgroundColor: colors.primaryMuted,
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 4,
  },
  sayLabel: {
    ...typography.subtitle,
    color: colors.textSecondary,
  },
  phrase: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -0.8,
    color: colors.text,
    textAlign: 'center',
    lineHeight: 42,
  },
  hint: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  recorderBlock: {
    alignItems: 'center',
    gap: 8,
  },
  permissionNote: {
    ...typography.caption,
    color: colors.danger,
    textAlign: 'center',
  },
  evaluating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'center',
  },
  evaluatingText: {
    ...typography.subtitle,
    color: colors.textSecondary,
  },
  footer: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
});
