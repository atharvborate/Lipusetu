export interface ModiCharacter {
  modi: string;
  devanagari: string;
  english: string;
  type: 'vowel' | 'consonant' | 'matra' | 'numeral' | 'symbol';
  audioNote?: string;
}

export interface ArchaicTerm {
  term: string;
  modernMarathi: string;
  englishMeaning: string;
  category: 'administrative' | 'military' | 'revenue' | 'honorific' | 'daily';
  contextExample?: string;
}

export interface HistoricalSample {
  id: string;
  title: string;
  titleMarathi: string;
  era: string;
  dateStr: string;
  location: string;
  documentType: string;
  description: string;
  descriptionMarathi: string;
  modiText: string;
  devanagariText: string;
  modernMarathiText: string;
  englishTranslation: string;
  confidenceScore: number;
  sampleImageUrl: string;
  archaicTermsFound: string[];
  historicalContext: string;
  lines?: { lineNo: number; modi: string; devanagari: string; modernMarathi: string; english?: string }[];
  entities?: {
    people?: string[];
    places?: string[];
    dates?: string[];
    amounts?: string[];
    seals?: string[];
  };
}

export interface LineBreakdown {
  lineNo: number;
  modi: string;
  devanagari: string;
  modernMarathi: string;
  english?: string;
}

export interface ExtractedEntities {
  people: string[];
  places: string[];
  dates: string[];
  amounts: string[];
  seals: string[];
}

export interface WordBreakdown {
  modi: string;
  devanagari: string;
  modern: string;
  grammaticalNote?: string;
}

export interface TranscriptionResult {
  id: string;
  userId?: string;
  timestamp: number;
  title: string;
  sourceType: 'image' | 'text' | 'chat';
  originalInput: string;
  modiScript: string;
  devanagariScript: string;
  modernMarathi: string;
  englishSummary: string;
  detailedAnalysis?: string;
  documentCategory?: string;
  confidence: number;
  processingTimeMs: number;
  wordCount: number;
  archaicTermsFound: ArchaicTerm[];
  lineBreakdown?: LineBreakdown[];
  wordBreakdown?: WordBreakdown[];
  entities?: ExtractedEntities;
  notes?: string;
  isFavorite?: boolean;
  tags?: string[];
  engineUsed?: 'local-ocr' | 'ai-vision' | 'knowledge-base';
}

export interface SearchHistoryItem {
  id: string;
  userId: string;
  query: string;
  category: 'transcription' | 'lexicon' | 'document' | 'chat';
  timestamp: number;
  resultCount?: number;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: 'Scholar' | 'Student' | 'Archivist' | 'Enthusiast' | 'FarmerFamily';
  institution?: string;
  avatarSeed: string;
  joinedDate: string;
  geminiApiKey?: string;
  isLoggedIn?: boolean;
  preferences: {
    theme: 'historical-warm' | 'dark-brass' | 'modern-clean';
    autoTranslateToModern: boolean;
    showConfidenceBadges: boolean;
    speechRate: number;
    language: 'mr' | 'en';
    preferredEngine: 'auto' | 'ai-vision' | 'local-ocr';
  };
  savedCount: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: number;
  modiText?: string;
  devanagariText: string;
  modernMarathiText?: string;
  englishExplanation?: string;
  sourceImage?: string;
  analysis?: {
    confidence: number;
    detectedCharacters: number;
    archaicWords: string[];
  };
}
