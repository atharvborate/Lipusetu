import { UserAccount, TranscriptionResult, SearchHistoryItem } from '../types';
import { DEFAULT_GEMINI_KEY } from './aiVision';

const DB_NAME = 'MoDe_Transcription_DB';
const DB_VERSION = 2;

// Fallback memory/localStorage keys
const STORAGE_USERS_KEY = 'mode_db_users';
const STORAGE_SEARCH_KEY = 'mode_db_search_history';
const STORAGE_TRANSCRIPTIONS_KEY = 'mode_db_transcriptions';
const STORAGE_CURRENT_USER_KEY = 'mode_db_active_user';

export const GUEST_USER: UserAccount = {
  id: 'usr_guest',
  name: 'अतिथी वाचक (Guest Visitor)',
  email: 'guest@lipisetu.org',
  role: 'Enthusiast',
  institution: 'सार्वजनिक वाचक',
  avatarSeed: 'guest',
  joinedDate: '2026-11-05',
  geminiApiKey: DEFAULT_GEMINI_KEY,
  isLoggedIn: false,
  preferences: {
    theme: 'historical-warm',
    autoTranslateToModern: true,
    showConfidenceBadges: true,
    speechRate: 0.9,
    language: 'mr',
    preferredEngine: 'ai-vision'
  },
  savedCount: 0
};

export const DEMO_USER: UserAccount = {
  id: 'usr_chhatrapati_scholar',
  name: 'डॉ. आनंद कुलकर्णी (Dr. Anand Kulkarni)',
  email: 'anand.kulkarni@lipisetu.org',
  password: 'demo',
  role: 'Scholar',
  institution: 'पुणे इतिहास संशोधन मंडळ (Pune Historical Society)',
  avatarSeed: 'scholar',
  joinedDate: '2025-01-10',
  geminiApiKey: DEFAULT_GEMINI_KEY,
  isLoggedIn: true,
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

class ModiDatabase {
  private db: IDBDatabase | null = null;
  private initPromise: Promise<IDBDatabase> | null = null;

  async getDB(): Promise<IDBDatabase> {
    if (this.db) return this.db;
    if (this.initPromise) return this.initPromise;

    this.initPromise = new Promise((resolve, reject) => {
      if (typeof window === 'undefined' || !window.indexedDB) {
        return reject(new Error('IndexedDB not supported in this environment'));
      }

      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Users store
        if (!db.objectStoreNames.contains('users')) {
          const userStore = db.createObjectStore('users', { keyPath: 'id' });
          userStore.createIndex('email', 'email', { unique: true });
        }

        // Search History store
        if (!db.objectStoreNames.contains('search_history')) {
          const searchStore = db.createObjectStore('search_history', { keyPath: 'id' });
          searchStore.createIndex('userId', 'userId', { unique: false });
          searchStore.createIndex('timestamp', 'timestamp', { unique: false });
        }

        // Transcriptions store
        if (!db.objectStoreNames.contains('transcriptions')) {
          const txStore = db.createObjectStore('transcriptions', { keyPath: 'id' });
          txStore.createIndex('userId', 'userId', { unique: false });
          txStore.createIndex('timestamp', 'timestamp', { unique: false });
          txStore.createIndex('isFavorite', 'isFavorite', { unique: false });
        }
      };

      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      request.onerror = () => {
        console.warn('IndexedDB failed to open, falling back to localStorage');
        reject(request.error);
      };
    });

    return this.initPromise;
  }

  // --- USER AUTHENTICATION & PROFILE METHODS ---

  async registerUser(userData: {
    name: string;
    email: string;
    password: string;
    role: UserAccount['role'];
    institution?: string;
  }): Promise<UserAccount> {
    const existing = await this.findUserByEmail(userData.email);
    if (existing) {
      throw new Error('या ईमेल पत्त्यावर आधीच खाते अस्तित्वात आहे. कृपया लॉगिन करा.');
    }

    const newUser: UserAccount = {
      id: 'usr_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      name: userData.name,
      email: userData.email.toLowerCase(),
      password: userData.password, // In production, password hash is used
      role: userData.role,
      institution: userData.institution || 'स्वतंत्र अभ्यासक',
      avatarSeed: 'user_' + Date.now(),
      joinedDate: new Date().toISOString().slice(0, 10),
      geminiApiKey: DEFAULT_GEMINI_KEY,
      isLoggedIn: true,
      preferences: {
        theme: 'historical-warm',
        autoTranslateToModern: true,
        showConfidenceBadges: true,
        speechRate: 0.9,
        language: 'mr',
        preferredEngine: 'ai-vision'
      },
      savedCount: 0
    };

    // Save to IndexedDB
    try {
      const db = await this.getDB();
      const tx = db.transaction('users', 'readwrite');
      tx.objectStore('users').put(newUser);
    } catch (e) {
      // Fallback
    }

    // Also mirror to localStorage
    const users = this.getLocalUsers();
    users.push(newUser);
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
    this.setActiveUser(newUser);

    return newUser;
  }

  async loginUser(email: string, password: string): Promise<UserAccount> {
    const cleanEmail = email.toLowerCase().trim();
    let user = await this.findUserByEmail(cleanEmail);

    if (!user) {
      // Check if trying demo login
      if (cleanEmail === DEMO_USER.email.toLowerCase() || cleanEmail === 'demo@lipisetu.org' || cleanEmail === 'demo@modetranscribe.org' || cleanEmail === 'anand.kulkarni@modearchive.org') {
        user = DEMO_USER;
      } else {
        throw new Error('हा ईमेल पत्ता सापडला नाही. कृपया खाते तयार करा (Sign Up).');
      }
    }

    if (user.password && user.password !== password) {
      throw new Error('चुकीचा पासवर्ड प्रविष्ट केला आहे.');
    }

    const activeUser = { ...user, isLoggedIn: true };
    this.setActiveUser(activeUser);
    return activeUser;
  }

  async findUserByEmail(email: string): Promise<UserAccount | null> {
    try {
      const db = await this.getDB();
      return new Promise((resolve) => {
        const tx = db.transaction('users', 'readonly');
        const index = tx.objectStore('users').index('email');
        const req = index.get(email.toLowerCase());
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (e) {
      const users = this.getLocalUsers();
      return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
    }
  }

  getActiveUser(): UserAccount {
    try {
      const raw = localStorage.getItem(STORAGE_CURRENT_USER_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn('Failed to parse active user:', e);
    }
    return GUEST_USER;
  }

  setActiveUser(user: UserAccount): void {
    localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(user));
  }

  logout(): void {
    localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
  }

  private getLocalUsers(): UserAccount[] {
    try {
      const raw = localStorage.getItem(STORAGE_USERS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      // Ignore
    }
    return [DEMO_USER];
  }

  // --- SEARCH HISTORY DATABASE METHODS ---

  async saveSearchQuery(
    userId: string,
    query: string,
    category: SearchHistoryItem['category'] = 'transcription',
    resultCount: number = 0
  ): Promise<SearchHistoryItem> {
    const trimmed = query.trim();
    if (!trimmed) throw new Error('Search query cannot be empty');

    const item: SearchHistoryItem = {
      id: 'srch_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      userId: userId || 'guest',
      query: trimmed,
      category,
      timestamp: Date.now(),
      resultCount
    };

    // Save to IndexedDB
    try {
      const db = await this.getDB();
      const tx = db.transaction('search_history', 'readwrite');
      tx.objectStore('search_history').put(item);
    } catch (e) {
      // Fallback
    }

    // Mirror to localStorage
    const history = this.getLocalSearchHistory();
    // Keep top 100 queries without duplicate consecutive queries
    const filtered = history.filter(h => !(h.query === trimmed && h.category === category));
    const updated = [item, ...filtered].slice(0, 100);
    localStorage.setItem(STORAGE_SEARCH_KEY, JSON.stringify(updated));

    return item;
  }

  async getSearchHistory(userId?: string): Promise<SearchHistoryItem[]> {
    try {
      const db = await this.getDB();
      return new Promise((resolve) => {
        const tx = db.transaction('search_history', 'readonly');
        const req = tx.objectStore('search_history').getAll();
        req.onsuccess = () => {
          let list = req.result as SearchHistoryItem[];
          if (userId) {
            list = list.filter(item => item.userId === userId || item.userId === 'guest');
          }
          list.sort((a, b) => b.timestamp - a.timestamp);
          resolve(list);
        };
        req.onerror = () => resolve(this.getLocalSearchHistory());
      });
    } catch (e) {
      return this.getLocalSearchHistory();
    }
  }

  async deleteSearchQuery(id: string): Promise<void> {
    try {
      const db = await this.getDB();
      const tx = db.transaction('search_history', 'readwrite');
      tx.objectStore('search_history').delete(id);
    } catch (e) {
      // Fallback
    }

    const list = this.getLocalSearchHistory().filter(item => item.id !== id);
    localStorage.setItem(STORAGE_SEARCH_KEY, JSON.stringify(list));
  }

  async clearSearchHistory(userId?: string): Promise<void> {
    try {
      const db = await this.getDB();
      const tx = db.transaction('search_history', 'readwrite');
      tx.objectStore('search_history').clear();
    } catch (e) {
      // Fallback
    }
    localStorage.removeItem(STORAGE_SEARCH_KEY);
  }

  private getLocalSearchHistory(): SearchHistoryItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_SEARCH_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [
      {
        id: 'srch_init_1',
        userId: DEMO_USER.id,
        query: 'जमीन इनाम सनद चावर',
        category: 'transcription',
        timestamp: Date.now() - 3600000 * 2,
        resultCount: 3
      },
      {
        id: 'srch_init_2',
        userId: DEMO_USER.id,
        query: 'छत्रपती शिवाजी राजमुद्रा',
        category: 'document',
        timestamp: Date.now() - 3600000 * 5,
        resultCount: 1
      },
      {
        id: 'srch_init_3',
        userId: DEMO_USER.id,
        query: 'मोर्तब सूद म्हणजे काय',
        category: 'lexicon',
        timestamp: Date.now() - 86400000,
        resultCount: 1
      }
    ];
  }

  // --- TRANSCRIPTIONS DATABASE METHODS ---

  async saveTranscription(item: TranscriptionResult): Promise<void> {
    try {
      const db = await this.getDB();
      const tx = db.transaction('transcriptions', 'readwrite');
      tx.objectStore('transcriptions').put(item);
    } catch (e) {
      // Fallback
    }

    const current = this.getLocalTranscriptions();
    const updated = [item, ...current.filter(t => t.id !== item.id)];
    localStorage.setItem(STORAGE_TRANSCRIPTIONS_KEY, JSON.stringify(updated));
  }

  async getTranscriptions(userId?: string): Promise<TranscriptionResult[]> {
    try {
      const db = await this.getDB();
      return new Promise((resolve) => {
        const tx = db.transaction('transcriptions', 'readonly');
        const req = tx.objectStore('transcriptions').getAll();
        req.onsuccess = () => {
          let list = req.result as TranscriptionResult[];
          list.sort((a, b) => b.timestamp - a.timestamp);
          resolve(list.length > 0 ? list : this.getLocalTranscriptions());
        };
        req.onerror = () => resolve(this.getLocalTranscriptions());
      });
    } catch (e) {
      return this.getLocalTranscriptions();
    }
  }

  private getLocalTranscriptions(): TranscriptionResult[] {
    try {
      const raw = localStorage.getItem(STORAGE_TRANSCRIPTIONS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  }
}

export const db = new ModiDatabase();

