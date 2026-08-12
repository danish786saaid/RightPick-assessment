/**
 * Shared domain types for tongue + speech assessment.
 *
 * When wiring real ML/AI APIs, keep response shapes close to these
 * interfaces so UI components stay stable.
 */

/** Possible outcomes from tongue posture / motor assessment. */
export type TongueAssessmentVerdict = 'normal' | 'check_recommended' | 'inconclusive';

export interface TongueAnalysisResult {
  /** ISO timestamp of when analysis finished. */
  analyzedAt: string;
  verdict: TongueAssessmentVerdict;
  /** 0–1 confidence from the model (mock uses a fixed value). */
  confidence: number;
  /** Human-readable summary shown in the result card. */
  summary: string;
  /**
   * Optional structured findings for future detail views.
   * Hook real model landmarks / asymmetry scores here.
   */
  findings?: {
    asymmetryScore?: number;
    deviationDirection?: 'left' | 'right' | 'none';
    notes?: string[];
  };
}

export interface SpeechPrompt {
  id: string;
  /** Display text, e.g. "Fifty-Fifty" */
  phrase: string;
  /** Optional phonetic hint for clinicians / future TTS. */
  phoneticHint?: string;
}

export interface SpeechEvaluationResult {
  promptId: string;
  phrase: string;
  /** Accuracy percentage 0–100. */
  accuracyPercent: number;
  /** Short coaching feedback for the patient. */
  feedback: string;
  /** Optional phoneme-level scores for a future detail UI. */
  phonemeScores?: Array<{ phoneme: string; score: number }>;
  evaluatedAt: string;
}

/** Local URI of a captured tongue photo ready for upload. */
export interface TongueCapturePayload {
  uri: string;
  width?: number;
  height?: number;
  /** Front camera expected for self-assessment. */
  facing: 'front' | 'back';
}

/** Local URI of a recorded utterance ready for speech API upload. */
export interface SpeechRecordingPayload {
  uri: string;
  durationMillis: number | null;
  prompt: SpeechPrompt;
}
