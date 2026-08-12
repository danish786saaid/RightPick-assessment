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
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { PromptCard } from '../components/speech/PromptCard';
import { RecordButton } from '../components/speech/RecordButton';
import { WaveformPlaceholder } from '../components/speech/WaveformPlaceholder';
import { EvaluationResultCard } from '../components/speech/EvaluationResultCard';
import { SPEECH_PROMPTS } from '../constants/speechPrompts';
import { evaluateSpeechMock } from '../services/speechEvaluation';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import type { SpeechEvaluationResult } from '../types/analysis';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SpeechPronunciation'>;

type EvalPhase = 'idle' | 'recording' | 'evaluating' | 'done';

/**
 * Speech Pronunciation screen
 *
 * Flow:
 *  1. Show a sample phrase prompt
 *  2. Record with expo-av (mic permission requested on first record)
 *  3. Mock evaluation → accuracy % + feedback
 *
 * Swap `evaluateSpeechMock` for a real ASR/scoring API when ready.
 */
export function SpeechPronunciationScreen(_props: Props) {
  const [promptIndex, setPromptIndex] = useState(0);
  const [phase, setPhase] = useState<EvalPhase>('idle');
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(
    null
  );
  const [result, setResult] = useState<SpeechEvaluationResult | null>(null);
  const recordingRef = useRef<Audio.Recording | null>(null);

  const prompt = SPEECH_PROMPTS[promptIndex];
  const isRecording = phase === 'recording';
  const isEvaluating = phase === 'evaluating';

  useEffect(() => {
    // Configure audio mode once for recording on iOS/Android.
    void Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    });

    return () => {
      // Cleanup any in-flight recorder on unmount.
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
      Alert.alert(
        'Microphone required',
        'Enable microphone access in Settings to run the pronunciation test.'
      );
    }
    return requested.granted;
  }, []);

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
      Alert.alert('Recording error', message);
      setPhase('idle');
    }
  }, [ensureMicPermission]);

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

      // Real ML: upload `uri` + expected phrase to your speech API.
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
      Alert.alert('Evaluation error', message);
      setPhase('idle');
    }
  }, [prompt]);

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
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Speech Pronunciation</Text>
        <Text style={styles.subtitle}>
          Speak the phrase clearly into the microphone. Scoring is mocked for
          this prototype.
        </Text>

        <PromptCard
          prompt={prompt}
          index={promptIndex}
          total={SPEECH_PROMPTS.length}
        />

        <View style={styles.recorderCard}>
          <WaveformPlaceholder active={isRecording} />
          <RecordButton
            isRecording={isRecording}
            disabled={isEvaluating}
            onPress={handleRecordPress}
          />
          {permissionGranted === false ? (
            <Text style={styles.permissionNote}>
              Microphone permission denied — recording is unavailable.
            </Text>
          ) : null}
        </View>

        {isEvaluating ? (
          <View style={styles.evaluating}>
            <ActivityIndicator color={colors.primary} />
            <Text style={styles.evaluatingText}>Evaluating pronunciation…</Text>
          </View>
        ) : null}

        {result ? <EvaluationResultCard result={result} /> : null}

        <PrimaryButton
          label="Next Phrase"
          variant="secondary"
          onPress={handleNextPrompt}
          disabled={isRecording || isEvaluating}
        />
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
    gap: 16,
  },
  title: {
    ...typography.title,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: -8,
  },
  recorderCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 16,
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
    paddingVertical: 8,
  },
  evaluatingText: {
    ...typography.subtitle,
    color: colors.textSecondary,
  },
});
