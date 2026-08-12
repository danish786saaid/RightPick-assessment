import React, { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CameraView } from 'expo-camera';
import { AppShell } from '../components/common/AppShell';
import { NavHeader } from '../components/common/NavHeader';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { Card } from '../components/common/Card';
import { CameraPreview } from '../components/tongue/CameraPreview';
import { OvalMouthOverlay } from '../components/tongue/OvalMouthOverlay';
import { AnalysisResultCard } from '../components/tongue/AnalysisResultCard';
import { analyzeTongueMock } from '../services/tongueAnalysis';
import { useI18n } from '../i18n/LanguageContext';
import { colors, layout } from '../theme/colors';
import { typography } from '../theme/typography';
import type { TongueAnalysisResult } from '../types/analysis';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'TongueAnalysis'>;

type AnalysisPhase = 'idle' | 'capturing' | 'analyzing' | 'done' | 'error';

/**
 * Tongue Analysis — featured camera card with action anchored below viewport.
 */
export function TongueAnalysisScreen(_props: Props) {
  const cameraRef = useRef<CameraView>(null);
  const [phase, setPhase] = useState<AnalysisPhase>('idle');
  const [result, setResult] = useState<TongueAnalysisResult | null>(null);
  const [cameraGranted, setCameraGranted] = useState(false);
  const { t } = useI18n();

  const isBusy = phase === 'capturing' || phase === 'analyzing';

  const handleAnalyze = useCallback(async () => {
    if (isBusy) return;
    if (!cameraGranted) {
      Alert.alert(t('tongueCameraRequired'), t('tongueCameraRequiredBody'));
      return;
    }

    setResult(null);
    setPhase('capturing');

    try {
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
        // so analysis UI remains demoable without a device camera.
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
      Alert.alert(t('tongueAnalysisFailed'), message);
    }
  }, [cameraGranted, isBusy, t]);

  const handleReset = useCallback(() => {
    setResult(null);
    setPhase('idle');
  }, []);

  return (
    <AppShell>
      <NavHeader
        title={t('tongueNavTitle')}
        subtitle={t('tongueNavSubtitle')}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.mainCard} padded={false}>
          <View style={styles.cameraStage}>
            <CameraPreview
              ref={cameraRef}
              facing="front"
              onPermissionChange={setCameraGranted}
            />
            <OvalMouthOverlay
              visible={cameraGranted && phase !== 'analyzing'}
              hint={t('tongueHint')}
            />

            {phase === 'analyzing' ? (
              <View style={styles.loadingOverlay}>
                <ActivityIndicator size="large" color={colors.primaryLight} />
                <Text style={styles.loadingText}>{t('tongueAnalyzing')}</Text>
              </View>
            ) : null}
          </View>

          <View style={styles.actionBar}>
            <Text style={styles.actionHint}>{t('tongueActionHint')}</Text>
            <PrimaryButton
              label={isBusy ? t('working') : t('analyzeTongue')}
              loading={isBusy}
              disabled={!cameraGranted && !isBusy}
              onPress={handleAnalyze}
              accessibilityHint={t('analyzeTongue')}
            />
            {result ? (
              <PrimaryButton
                label={t('analyzeAgain')}
                variant="ghost"
                onPress={handleReset}
              />
            ) : null}
          </View>
        </Card>

        {result ? <AnalysisResultCard result={result} /> : null}
      </ScrollView>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: 16,
    paddingBottom: 32,
    gap: 16,
  },
  mainCard: {
    overflow: 'hidden',
  },
  cameraStage: {
    width: '100%',
    height: layout.cameraHeight,
    backgroundColor: '#070D1C',
    position: 'relative',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    zIndex: 30,
  },
  loadingText: {
    ...typography.subtitle,
    color: colors.text,
  },
  actionBar: {
    padding: 20,
    gap: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  actionHint: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
