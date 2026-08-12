/**
 * Tongue analysis service (MOCK).
 *
 * ---------------------------------------------------------------------------
 * INTEGRATION POINT — replace `analyzeTongueMock` with a real API call:
 *
 *   1. Upload `payload.uri` (multipart/form-data or base64) to your ML endpoint.
 *   2. Map the model JSON response → `TongueAnalysisResult`.
 *   3. Keep the same function signature so TongueAnalysisScreen needs no UI changes.
 *
 * Example (pseudo):
 *   const form = new FormData();
 *   form.append('image', { uri: payload.uri, type: 'image/jpeg', name: 'tongue.jpg' });
 *   const res = await fetch(`${API_BASE}/v1/tongue/analyze`, { method: 'POST', body: form });
 *   return mapApiResponse(await res.json());
 * ---------------------------------------------------------------------------
 */

import type { TongueAnalysisResult, TongueCapturePayload } from '../types/analysis';

const MOCK_LATENCY_MS = 1800;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Mock analysis — randomly returns Normal or Check Recommended so the UI
 * can be demoed without a backend.
 */
export async function analyzeTongueMock(
  payload: TongueCapturePayload
): Promise<TongueAnalysisResult> {
  // Soft validation so future real callers still pass a capture object.
  if (!payload?.uri) {
    throw new Error('Tongue capture is missing an image URI.');
  }

  await delay(MOCK_LATENCY_MS);

  const isNormal = Math.random() > 0.35;

  if (isNormal) {
    return {
      analyzedAt: new Date().toISOString(),
      verdict: 'normal',
      confidence: 0.91,
      summary: 'Analysis Complete: Normal',
      findings: {
        asymmetryScore: 0.08,
        deviationDirection: 'none',
        notes: ['Tongue protrusion centered', 'No obvious unilateral weakness'],
      },
    };
  }

  return {
    analyzedAt: new Date().toISOString(),
    verdict: 'check_recommended',
    confidence: 0.78,
    summary: 'Analysis Complete: Check Recommended',
    findings: {
      asymmetryScore: 0.42,
      deviationDirection: Math.random() > 0.5 ? 'left' : 'right',
      notes: ['Possible deviation on protrusion', 'Consider clinician review'],
    },
  };
}

/**
 * Placeholder for a future streaming / on-device model path.
 * Keep this stub so clients can switch implementations via DI.
 */
export async function analyzeTongueLivePreview(_frameUri: string): Promise<null> {
  // TODO: feed camera frames to an on-device model (TFLite / Core ML / MediaPipe).
  return null;
}
