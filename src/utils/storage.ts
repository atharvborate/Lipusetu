import { TranscriptionResult, UserAccount, ChatMessage } from '../types';
import { HISTORICAL_SAMPLES } from '../data/modiKnowledge';

import { DEFAULT_GEMINI_KEY } from './aiVision';

const STORAGE_KEY_USER = 'mode_transcription_user';
const STORAGE_KEY_HISTORY = 'mode_transcription_history';
const STORAGE_KEY_CHATS = 'mode_transcription_chats';

export const DEFAULT_USER: UserAccount = {
  id: 'usr_default',
  name: 'ऐतिहासिक अभ्यासक (Explorer)',
  email: 'explorer@lipisetu.org',
  role: 'Scholar',
  institution: 'पुणे इतिहास संशोधन मंडळ (Pune Historical Society)',
  avatarSeed: 'shivaji',
  joinedDate: '2025-01-15',
  geminiApiKey: DEFAULT_GEMINI_KEY,
  preferences: {
    theme: 'historical-warm',
    autoTranslateToModern: true,
    showConfidenceBadges: true,
    speechRate: 0.9,
    language: 'mr',
    preferredEngine: 'ai-vision'
  },
  savedCount: 4
};

// Seed initial history from the samples so new users immediately have rich data
export function getInitialHistory(): TranscriptionResult[] {
  return HISTORICAL_SAMPLES.map(sample => ({
    id: sample.id,
    timestamp: Date.now() - Math.floor(Math.random() * 86400000 * 10),
    title: sample.titleMarathi,
    sourceType: 'image',
    originalInput: sample.sampleImageUrl,
    modiScript: sample.modiText,
    devanagariScript: sample.devanagariText,
    modernMarathi: sample.modernMarathiText,
    englishSummary: sample.englishTranslation,
    confidence: sample.confidenceScore,
    processingTimeMs: 1420,
    wordCount: sample.devanagariText.split(' ').length,
    archaicTermsFound: sample.archaicTermsFound.map(t => ({
      term: t,
      modernMarathi: 'ऐतिहासिक दफ्तरी संज्ञा',
      englishMeaning: 'Historical administrative terminology',
      category: 'administrative'
    })),
    notes: `${sample.era} - ${sample.location}`,
    isFavorite: true,
    tags: [sample.documentType, sample.era.split(' ')[0]]
  }));
}

export function loadUserAccount(): UserAccount {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USER);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.geminiApiKey) {
        parsed.geminiApiKey = DEFAULT_GEMINI_KEY;
        parsed.preferences.preferredEngine = 'ai-vision';
      }
      return parsed;
    }
  } catch (e) {
    console.error('Failed to load user account:', e);
  }
  return DEFAULT_USER;
}

export function saveUserAccount(user: UserAccount): void {
  try {
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
  } catch (e) {
    console.error('Failed to save user account:', e);
  }
}

export function loadHistory(): TranscriptionResult[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load history:', e);
  }
  const initial = getInitialHistory();
  saveHistory(initial);
  return initial;
}

export function saveHistory(history: TranscriptionResult[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
  } catch (e) {
    console.error('Failed to save history:', e);
  }
}

export function addTranscriptionToHistory(item: TranscriptionResult): TranscriptionResult[] {
  const current = loadHistory();
  const updated = [item, ...current.filter(i => i.id !== item.id)];
  saveHistory(updated);
  return updated;
}

export function deleteFromHistory(id: string): TranscriptionResult[] {
  const current = loadHistory();
  const updated = current.filter(i => i.id !== id);
  saveHistory(updated);
  return updated;
}

export function toggleFavorite(id: string): TranscriptionResult[] {
  const current = loadHistory();
  const updated = current.map(item => item.id === id ? { ...item, isFavorite: !item.isFavorite } : item);
  saveHistory(updated);
  return updated;
}

export function loadChatMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CHATS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load chats:', e);
  }
  return [
    {
      id: 'chat-welcome',
      sender: 'assistant',
      timestamp: Date.now() - 3600000,
      devanagariText: 'नमस्कार! मी LipiSetu AI आहे. तुम्ही मला मोडी लिपीतील कोणताही मजकूर किंवा छायाचित्र पाठवू शकता. मी त्याचे मराठीत तात्काळ लिप्यंतर व अर्थ स्पष्ट करून देईन!',
      modernMarathiText: 'तुम्ही खालील मोडी कीबोर्ड वापरून टाइप करू शकता किंवा ऐतिहासिक दस्तऐवजाचे छायाचित्र जोडू शकता.',
      englishExplanation: 'Welcome to LipiSetu — Bridging the Past with the Present. Share any Modi script image or text to get an instant Marathi translation and context.'
    }
  ];
}

export function saveChatMessages(messages: ChatMessage[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_CHATS, JSON.stringify(messages));
  } catch (e) {
    console.error('Failed to save chats:', e);
  }
}

