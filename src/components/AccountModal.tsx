import React, { useState } from 'react';
import { UserAccount, TranscriptionResult } from '../types';
import {
  User,
  Shield,
  Settings,
  HardDrive,
  Download,
  Upload,
  LogOut,
  Save,
  Check,
  Sparkles,
  Award,
  BookOpen,
  KeyRound
} from 'lucide-react';
import { saveUserAccount, saveHistory } from '../utils/storage';

interface AccountModalProps {
  user: UserAccount;
  onUpdateUser: (user: UserAccount) => void;
  isOpen: boolean;
  onClose: () => void;
  history: TranscriptionResult[];
  onImportHistory: (imported: TranscriptionResult[]) => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  user,
  onUpdateUser,
  isOpen,
  onClose,
  history,
  onImportHistory
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'data'>('profile');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [formData, setFormData] = useState<UserAccount>({ ...user });
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser(formData);
    saveUserAccount(formData);
    setIsEditing(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleExportBackup = () => {
    const backupData = {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      user,
      history
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LipiSetu_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (json.history && Array.isArray(json.history)) {
          onImportHistory(json.history);
          saveHistory(json.history);
          if (json.user) {
            onUpdateUser(json.user);
            saveUserAccount(json.user);
          }
          alert(`यशस्वी! ${json.history.length} दस्तऐवज आयात केले गेले.`);
        } else {
          alert('फाइल संरचनेत त्रुटी आढळली.');
        }
      } catch (err) {
        alert('अवैध JSON फाइल.');
      }
    };
    reader.readAsText(file);
  };

  const totalWords = history.reduce((acc, h) => acc + (h.wordCount || 0), 0);
  const totalArchaic = history.reduce((acc, h) => acc + (h.archaicTermsFound?.length || 0), 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-parchment-50 border border-parchment-400 rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-royal-maroon to-royal-saffron p-6 text-parchment-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-parchment-50/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl font-serif font-bold shadow-inner">
              𑘫𑘿𑘨𑘲
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl leading-tight">
                {user.name}
              </h3>
              <p className="text-xs text-parchment-200 flex items-center gap-1.5 mt-0.5">
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-white font-medium">
                  {user.role}
                </span>
                <span>• {user.email}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex border-b border-parchment-300 bg-parchment-100 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'profile'
                ? 'border-royal-maroon text-royal-maroon bg-parchment-50'
                : 'border-transparent text-ink-muted hover:text-ink-dark'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            माझे खाते (Profile)
          </button>

          <button
            onClick={() => setActiveTab('preferences')}
            className={`flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'preferences'
                ? 'border-royal-maroon text-royal-maroon bg-parchment-50'
                : 'border-transparent text-ink-muted hover:text-ink-dark'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            पसंती (Preferences)
          </button>

          <button
            onClick={() => setActiveTab('data')}
            className={`flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'data'
                ? 'border-royal-maroon text-royal-maroon bg-parchment-50'
                : 'border-transparent text-ink-muted hover:text-ink-dark'
            }`}
          >
            <HardDrive className="w-3.5 h-3.5" />
            माहिती साठा (Backup & Storage)
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[65vh] overflow-y-auto">
          {savedSuccess && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              बदल यशस्वीपणे जतन झाले आहेत!
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-parchment-200/80 border border-parchment-300 text-center">
                  <div className="text-xl font-bold font-serif text-royal-maroon">
                    {history.length}
                  </div>
                  <div className="text-[11px] text-ink-muted mt-0.5">जतन दस्तऐवज</div>
                </div>

                <div className="p-3 rounded-2xl bg-parchment-200/80 border border-parchment-300 text-center">
                  <div className="text-xl font-bold font-serif text-royal-saffron">
                    {totalWords}
                  </div>
                  <div className="text-[11px] text-ink-muted mt-0.5">वाचलेले शब्द</div>
                </div>

                <div className="p-3 rounded-2xl bg-parchment-200/80 border border-parchment-300 text-center">
                  <div className="text-xl font-bold font-serif text-royal-gold">
                    {totalArchaic}
                  </div>
                  <div className="text-[11px] text-ink-muted mt-0.5">ऐतिहासिक संज्ञा</div>
                </div>
              </div>

              {/* Profile Details or Edit Form */}
              {isEditing ? (
                <form onSubmit={handleSaveProfile} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-ink-dark mb-1">नाव (Full Name)</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-parchment-400 bg-white focus:outline-none focus:ring-2 focus:ring-royal-maroon"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-ink-dark mb-1">ईमेल (Email Address)</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-parchment-400 bg-white focus:outline-none focus:ring-2 focus:ring-royal-maroon"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-ink-dark mb-1">भूमिका (Role)</label>
                      <select
                        value={formData.role}
                        onChange={e => setFormData({ ...formData, role: e.target.value as any })}
                        className="w-full px-3 py-2 rounded-xl border border-parchment-400 bg-white focus:outline-none focus:ring-2 focus:ring-royal-maroon"
                      >
                        <option value="Scholar">इतिहास संशोधक (Scholar)</option>
                        <option value="Student">विद्यार्थी (Student)</option>
                        <option value="Archivist">अभिलेखागार तज्ज्ञ (Archivist)</option>
                        <option value="Enthusiast">इतिहास प्रेमी (Enthusiast)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-ink-dark mb-1">संस्था / गाव (Institution / Town)</label>
                      <input
                        type="text"
                        value={formData.institution || ''}
                        onChange={e => setFormData({ ...formData, institution: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-parchment-400 bg-white focus:outline-none focus:ring-2 focus:ring-royal-maroon"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-2.5 bg-royal-maroon text-white font-semibold rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <Save className="w-4 h-4" />
                      जतन करा
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2.5 bg-parchment-300 text-ink-dark font-medium rounded-xl"
                    >
                      रद्द
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between items-center py-2 border-b border-parchment-200">
                    <span className="text-ink-muted">नाव:</span>
                    <span className="font-semibold text-ink-dark">{user.name}</span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-parchment-200">
                    <span className="text-ink-muted">ईमेल:</span>
                    <span className="font-semibold text-ink-dark">{user.email}</span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-parchment-200">
                    <span className="text-ink-muted">भूमिका:</span>
                    <span className="font-semibold text-ink-dark">{user.role}</span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-parchment-200">
                    <span className="text-ink-muted">संस्था:</span>
                    <span className="font-semibold text-ink-dark">{user.institution || 'स्वतंत्र अभ्यासक'}</span>
                  </div>

                  <button
                    onClick={() => {
                      setFormData({ ...user });
                      setIsEditing(true);
                    }}
                    className="w-full mt-2 py-2.5 bg-parchment-200 hover:bg-parchment-300 text-ink-dark font-semibold rounded-xl border border-parchment-400 transition-colors"
                  >
                    माहिती संपादित करा (Edit Account)
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="space-y-4 text-xs">
              <div className="p-3 rounded-xl bg-parchment-200/60 border border-parchment-300 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-ink-dark">आधुनिक मराठी भाषांतर स्वयंचलित दाखवा</div>
                  <div className="text-ink-muted text-[11px]">Auto-generate modern Marathi meaning alongside Devanagari</div>
                </div>
                <input
                  type="checkbox"
                  checked={user.preferences.autoTranslateToModern}
                  onChange={e => {
                    const updated = {
                      ...user,
                      preferences: { ...user.preferences, autoTranslateToModern: e.target.checked }
                    };
                    onUpdateUser(updated);
                    saveUserAccount(updated);
                  }}
                  className="w-4 h-4 rounded accent-royal-maroon"
                />
              </div>

              <div className="p-3 rounded-xl bg-parchment-200/60 border border-parchment-300 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-ink-dark">विश्वासार्हता टक्केवारी दर्शवा</div>
                  <div className="text-ink-muted text-[11px]">Show OCR accuracy & confidence meters</div>
                </div>
                <input
                  type="checkbox"
                  checked={user.preferences.showConfidenceBadges}
                  onChange={e => {
                    const updated = {
                      ...user,
                      preferences: { ...user.preferences, showConfidenceBadges: e.target.checked }
                    };
                    onUpdateUser(updated);
                    saveUserAccount(updated);
                  }}
                  className="w-4 h-4 rounded accent-royal-maroon"
                />
              </div>

              <div className="p-3 rounded-xl bg-parchment-200/60 border border-parchment-300">
                <div className="flex justify-between items-center mb-2">
                  <div className="font-semibold text-ink-dark">ध्वनी वाचनाचा वेग (Voice Speech Rate)</div>
                  <span className="font-mono">{user.preferences.speechRate}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="1.5"
                  step="0.1"
                  value={user.preferences.speechRate}
                  onChange={e => {
                    const updated = {
                      ...user,
                      preferences: { ...user.preferences, speechRate: parseFloat(e.target.value) }
                    };
                    onUpdateUser(updated);
                    saveUserAccount(updated);
                  }}
                  className="w-full accent-royal-maroon"
                />
              </div>
            </div>
          )}

          {activeTab === 'data' && (
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-parchment-200/60 border border-parchment-300">
                <div className="font-semibold text-ink-dark flex items-center gap-2">
                  <HardDrive className="w-4 h-4 text-royal-maroon" />
                  स्थानिक ऑफलाइन साठा (Local Offline Storage)
                </div>
                <p className="text-ink-muted mt-1 text-[11px] leading-relaxed">
                  सर्व हस्तलिखित छायाचित्रे, मोडी लिप्यंतर आणि शब्दकोश तुमच्या ब्राउझरच्या स्थानिक साठ्यात (localStorage) सुरक्षितपणे जतन केले आहेत.
                </p>
                <div className="mt-3 text-[11px] font-mono text-ink-muted">
                  दस्तऐवज संख्या: {history.length} | डेटा आकार: ~{(JSON.stringify(history).length / 1024).toFixed(1)} KB
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleExportBackup}
                  className="p-3 rounded-xl bg-royal-maroon hover:bg-royal-maroon/90 text-parchment-50 font-semibold flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  बॅकअप डाउनलोड करा
                </button>

                <label className="p-3 rounded-xl bg-parchment-200 hover:bg-parchment-300 text-ink-dark font-semibold border border-parchment-400 flex items-center justify-center gap-2 cursor-pointer transition-colors">
                  <Upload className="w-4 h-4" />
                  बॅकअप आयात करा
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportBackup}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

