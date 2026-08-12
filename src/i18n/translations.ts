/**
 * App copy dictionary — English + Traditional Chinese.
 * Screens render via `useI18n().t('key')` so UI layout stays unchanged.
 */

export type Lang = 'en' | 'zh';

export const translations = {
  en: {
    // Home banner
    headerTag: 'StrokeCheck',
    headerTitle: 'StrokeCheck',
    headerSubtitle: 'Quick daily tongue motor & speech screening',
    badgeReady: 'Ready',
    sectionTitle: 'ASSESSMENT MODULES',
    footerNote: 'Prototype Screening Tool',

    // Modules
    module1Title: 'Tongue Movement Analysis',
    module1Desc:
      'Align your face to check tongue motor alignment and positioning.',
    module1Duration: '2 Mins',
    module2Title: 'Speech & Pronunciation',
    module2Desc:
      'Read aloud quick phrases to test articulation and speech clarity.',
    module2Duration: '3 Mins',
    startCheck: 'Start Check',

    // Shared buttons / camera
    grantCameraAccess: 'Grant Camera Access',
    analyzeTongue: 'Analyze Tongue',
    analyzeAgain: 'Analyze Again',
    nextPhrase: 'Next Phrase',
    working: 'Working…',
    cameraModalTitle: 'Camera Access Needed',
    cameraModalDesc: 'We need camera access to capture tongue posture.',
    cameraChecking: 'Checking camera…',
    cameraCheckingDesc: 'Please wait while we verify permissions.',
    cameraPaused: 'Camera paused',

    // Tongue screen
    tongueNavTitle: 'Tongue Movement',
    tongueNavSubtitle: 'Motor screening',
    tongueHint: 'Stick out your tongue and center it in the oval',
    tongueAnalyzing: 'Analyzing tongue posture…',
    tongueActionHint: 'Align your face in the guide, then start the check.',
    tongueCameraRequired: 'Camera required',
    tongueCameraRequiredBody:
      'Grant camera access before running tongue analysis.',
    tongueAnalysisFailed: 'Analysis failed',
    resultLabel: 'Result',
    confidenceLabel: 'Confidence',
    verdictNormal: 'Analysis Complete: Normal',
    verdictCheck: 'Analysis Complete: Check Recommended',
    noteCentered: 'Tongue protrusion centered',
    noteNoWeakness: 'No obvious unilateral weakness',
    noteDeviation: 'Possible deviation on protrusion',
    noteReview: 'Consider clinician review',

    // Speech screen
    speechNavTitle: 'Speech & Pronunciation',
    speechNavSubtitle: 'Articulation practice',
    promptOf: 'Prompt {current} of {total}',
    sayLabel: 'Say',
    tapToRecord: 'Tap to record',
    recordingTapStop: 'Recording… tap to stop',
    micDenied: 'Microphone permission denied — recording is unavailable.',
    evaluating: 'Evaluating pronunciation…',
    micRequired: 'Microphone required',
    micRequiredBody:
      'Enable microphone access in Settings to run the pronunciation test.',
    recordingError: 'Recording error',
    evaluationError: 'Evaluation error',
    evaluationLabel: 'Evaluation',
    accuracyCaption: 'Pronunciation accuracy',
    feedbackExcellent:
      'Excellent clarity. Keep a steady pace and maintain this articulation.',
    feedbackGood:
      'Good effort. Slow slightly and emphasize consonant endings.',
    feedbackPractice:
      'Practice again with a clearer attack on each syllable. Face the mic and speak louder.',

    // Lang toggle
    langEn: 'EN',
    langZh: '繁',
    goBack: 'Go back',
  },
  zh: {
    headerTag: 'StrokeCheck',
    headerTitle: 'StrokeCheck 中風健康檢測',
    headerSubtitle: '快速每日舌頭運動與語言能力評估',
    badgeReady: '準備就緒',
    sectionTitle: '評估項目',
    footerNote: '原型篩檢工具',

    module1Title: '舌頭靈敏度分析',
    module1Desc: '將面部對齊對框，檢測舌頭運動與姿勢。',
    module1Duration: '2 分鐘',
    module2Title: '語言發音測試',
    module2Desc: '朗讀簡單字詞，測試發音清晰度與言語能力。',
    module2Duration: '3 分鐘',
    startCheck: '開始測試',

    grantCameraAccess: '允許使用鏡頭',
    analyzeTongue: '開始分析舌頭',
    analyzeAgain: '再次分析',
    nextPhrase: '下一句',
    working: '處理中…',
    cameraModalTitle: '需要鏡頭權限',
    cameraModalDesc: '需要存取鏡頭以協助進行舌頭姿勢評估。',
    cameraChecking: '正在檢查鏡頭…',
    cameraCheckingDesc: '請稍候，正在確認權限。',
    cameraPaused: '鏡頭已暫停',

    tongueNavTitle: '舌頭靈敏度',
    tongueNavSubtitle: '運動評估',
    tongueHint: '伸出舌頭，並將其置於橢圓框中央',
    tongueAnalyzing: '正在分析舌頭姿勢…',
    tongueActionHint: '將臉部對齊導引框後，開始檢測。',
    tongueCameraRequired: '需要鏡頭',
    tongueCameraRequiredBody: '請先允許使用鏡頭，再進行舌頭分析。',
    tongueAnalysisFailed: '分析失敗',
    resultLabel: '結果',
    confidenceLabel: '信心指數',
    verdictNormal: '分析完成：正常',
    verdictCheck: '分析完成：建議進一步檢查',
    noteCentered: '舌頭伸出位置置中',
    noteNoWeakness: '未見明顯單側無力',
    noteDeviation: '伸出時可能出現偏向',
    noteReview: '建議由臨床人員複核',

    speechNavTitle: '語言發音',
    speechNavSubtitle: '構音練習',
    promptOf: '提示 {current} / {total}',
    sayLabel: '請說',
    tapToRecord: '點擊開始錄音',
    recordingTapStop: '錄音中… 再點一下結束',
    micDenied: '麥克風權限已拒絕 — 無法錄音。',
    evaluating: '正在評估發音…',
    micRequired: '需要麥克風',
    micRequiredBody: '請在設定中啟用麥克風，以進行發音測試。',
    recordingError: '錄音錯誤',
    evaluationError: '評估錯誤',
    evaluationLabel: '評估結果',
    accuracyCaption: '發音準確度',
    feedbackExcellent: '清晰度很好。請保持穩定語速與構音。',
    feedbackGood: '表現不錯。請稍微放慢，並強調字尾子音。',
    feedbackPractice: '請再練習一次，讓每個音節更清楚。面向麥克風並提高音量。',

    langEn: 'EN',
    langZh: '繁',
    goBack: '返回',
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

export function translate(
  lang: Lang,
  key: TranslationKey,
  vars?: Record<string, string | number>
): string {
  let value: string = translations[lang][key] ?? translations.en[key];
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      value = value.replace(`{${k}}`, String(v));
    });
  }
  return value;
}
