/**
 * Speech pronunciation evaluation service (MOCK).
 *
 * ---------------------------------------------------------------------------
 * INTEGRATION POINT — replace `evaluateSpeechMock` with a real API call:
 *
 *   1. Upload `payload.uri` (audio/m4a or wav) + expected phrase to your ASR/scoring API.
 *   2. Map accuracy + feedback → `SpeechEvaluationResult`.
 *   3. Preserve the function signature for drop-in use in SpeechPronunciationScreen.
 *
 * Example (pseudo):
 *   const form = new FormData();
 *   form.append('audio', { uri: payload.uri, type: 'audio/m4a', name: 'utterance.m4a' });
 *   form.append('expected_phrase', payload.prompt.phrase);
 *   const res = await fetch(`${API_BASE}/v1/speech/evaluate`, { method: 'POST', body: form });
 *   return mapApiResponse(await res.json());
 * ---------------------------------------------------------------------------
 */

import type { SpeechEvaluationResult, SpeechRecordingPayload } from '../types/analysis';

const MOCK_LATENCY_MS = 1600;

/** Default practice prompts for the prototype. Expand as needed. */
export const DEFAULT_SPEECH_PROMPTS = [
  {
    id: 'fifty-fifty',
    phrase: 'Fifty-Fifty',
    phoneticHint: '/ˈfɪfti ˈfɪfti/',
  },
  {
    id: 'tip-top',
    phrase: 'Tip-Top',
    phoneticHint: '/tɪp tɒp/',
  },
  {
    id: 'red-leather',
    phrase: 'Red leather, yellow leather',
    phoneticHint: 'articulation drill',
  },
] as const;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Mock evaluation — returns a plausible accuracy % and coaching feedback.
 */
export async function evaluateSpeechMock(
  payload: SpeechRecordingPayload
): Promise<SpeechEvaluationResult> {
  if (!payload?.uri) {
    throw new Error('Speech recording is missing an audio URI.');
  }

  await delay(MOCK_LATENCY_MS);

  // Bias toward mid–high scores for a friendly demo experience.
  const accuracyPercent = Math.round(62 + Math.random() * 35);

  let feedback: string;
  if (accuracyPercent >= 90) {
    feedback = 'Excellent clarity. Keep a steady pace and maintain this articulation.';
  } else if (accuracyPercent >= 75) {
    feedback = 'Good effort. Slow slightly and emphasize consonant endings.';
  } else {
    feedback =
      'Practice again with a clearer attack on each syllable. Face the mic and speak louder.';
  }

  return {
    promptId: payload.prompt.id,
    phrase: payload.prompt.phrase,
    accuracyPercent,
    feedback,
    phonemeScores: [
      { phoneme: 'onset', score: Math.min(100, accuracyPercent + 4) },
      { phoneme: 'nucleus', score: accuracyPercent },
      { phoneme: 'coda', score: Math.max(40, accuracyPercent - 6) },
    ],
    evaluatedAt: new Date().toISOString(),
  };
}
