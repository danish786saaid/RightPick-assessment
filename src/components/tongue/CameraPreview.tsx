import React, { forwardRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions, type CameraType } from 'expo-camera';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { PrimaryButton } from '../common/PrimaryButton';

interface CameraPreviewProps {
  /** Prefer front camera for self tongue assessment. */
  facing?: CameraType;
  /** When false, render a dimmed placeholder instead of live preview. */
  active?: boolean;
}

/**
 * Live camera preview wrapper.
 *
 * Uses `expo-camera` CameraView + permission hook.
 * Parent screens can take photos via the forwarded ref:
 *   const photo = await cameraRef.current?.takePictureAsync(...)
 *
 * TODO (ML): pass frames / stills into tongueAnalysis service.
 */
export const CameraPreview = forwardRef<CameraView, CameraPreviewProps>(
  function CameraPreview({ facing = 'front', active = true }, ref) {
    const [permission, requestPermission] = useCameraPermissions();

    if (!permission) {
      return (
        <View style={[styles.container, styles.centered]}>
          <Text style={styles.message}>Checking camera permission…</Text>
        </View>
      );
    }

    if (!permission.granted) {
      return (
        <View style={[styles.container, styles.centered, styles.permissionPad]}>
          <Text style={styles.message}>
            Camera access is required for tongue analysis.
          </Text>
          <PrimaryButton
            label="Grant Camera Access"
            onPress={requestPermission}
            accessibilityHint="Opens the system permission dialog for camera"
          />
        </View>
      );
    }

    if (!active) {
      return (
        <View style={[styles.container, styles.centered]}>
          <Text style={styles.message}>Camera paused</Text>
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <CameraView
          ref={ref}
          style={StyleSheet.absoluteFill}
          facing={facing}
          mirror={facing === 'front'}
          mode="picture"
        />
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1220',
    overflow: 'hidden',
    borderRadius: 20,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  permissionPad: {
    padding: 24,
    gap: 16,
  },
  message: {
    ...typography.body,
    color: colors.textOnPrimary,
    textAlign: 'center',
    opacity: 0.9,
  },
});
