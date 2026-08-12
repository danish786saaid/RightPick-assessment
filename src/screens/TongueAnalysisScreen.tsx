import React, { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CameraView } from 'expo-camera';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { CameraPreview } from '../components/tongue/CameraPreview';
import { OvalMouthOverlay } from '../components/tongue/OvalMouthOverlay';
import { AnalysisResultCard } from '../components/tongue/AnalysisResultCard';
import { analyzeTongueMock } from '../services/tongueAnalysis';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import type { TongueAnalysisResult } from '../types/analysis';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'TongueAnalysis'>;

type AnalysisPhase = 'idle' | 'capturing' | 'analyzing' | 'done' | 'error';

/**
 * Tongue Analysis screen
 *
 * Flow:
 *  1. Live front-camera preview + oval mouth guide
 *  2. "Analyze Tongue" captures a still (or uses a placeholder URI on failure)
 *  3. Mock service returns Normal / Check Recommended
 *
 * Swap `analyzeTongueMock` for a real endpoint when ready.
 */
export function TongueAnalysisScreen(_props: Props) {
  const cameraRef = useRef<CameraView>(null);
  const [phase, setPhase] = useState<AnalysisPhase>('idle');
  const [result, setResult] = useState<TongueAnalysisResult | null>(null);

  const isBusy = phase === 'capturing' || phase === 'analyzing';

  const handleAnalyze = useCallback(async () => {
    if (isBusy) return;

    setResult(null);
    setPhase('capturing');

    try {
      // Capture a still for the (mock) pipeline.
      // Real ML: upload this URI or stream frames to your model host.
      let imageUri = 'mock://tongue-capture-placeholder';

      try {
        const photo = await cameraRef.current?.takePictureAsync({
          quality: 0.7,
          skipProcessing: true,
        });
        if (photo?.uri) {
          imageUri = photo.uri;
        }
      } catch {
        // Expo Go / simulator may fail capture — continue with placeholder URI
        // so the mock analysis UI remains demoable.
        console.warn(
          '[TongueAnalysis] takePictureAsync failed; using placeholder URI for mock analysis.'
        );
      }

      setPhase('analyzing');

      const analysis = await analyzeTongueMock({
        uri: imageUri,
        facing: 'front',
      });

      setResult(analysis);
      setPhase('done');
    } catch (error) {
      setPhase('error');
      const message =
        error instanceof Error ? error.message : 'Unknown analysis error';
      Alert.alert('Analysis failed', message);
    }
  }, [isBusy]);

  const handleReset = useCallback(() => {
    setResult(null);
    setPhase('idle');
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <View style={styles.cameraShell}>
        <CameraPreview ref={cameraRef} facing="front" />
        <OvalMouthOverlay hint="Stick out your tongue and center it in the oval" />

        {phase === 'analyzing' ? (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={colors.primaryLight} />
            <Text style={styles.loadingText}>Analyzing tongue posture…</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Tongue Analysis</Text>
        <Text style={styles.panelBody}>
          Align your face, then run a mock assessment. Results are placeholders
          until an ML endpoint is connected.
        </Text>

        {result ? <AnalysisResultCard result={result} /> : null}

        <PrimaryButton
          label={isBusy ? 'Working…' : 'Analyze Tongue'}
          loading={isBusy}
          onPress={handleAnalyze}
          accessibilityHint="Captures a frame and runs mock tongue analysis"
        />

        {result ? (
          <PrimaryButton
            label="Analyze Again"
            variant="ghost"
            onPress={handleReset}
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  cameraShell: {
    flex: 1.15,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    ...typography.subtitle,
    color: colors.textOnPrimary,
  },
  panel: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    gap: 12,
  },
  panelTitle: {
    ...typography.title,
    color: colors.text,
  },
  panelBody: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
