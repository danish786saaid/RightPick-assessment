/**
 * Sample speech prompts for the pronunciation screen.
 * Keep content data separate from UI so clinicians can swap word lists later.
 */
import { DEFAULT_SPEECH_PROMPTS } from '../services/speechEvaluation';
import type { SpeechPrompt } from '../types/analysis';

export const SPEECH_PROMPTS: SpeechPrompt[] = DEFAULT_SPEECH_PROMPTS.map((p) => ({
  id: p.id,
  phrase: p.phrase,
  phoneticHint: p.phoneticHint,
}));
