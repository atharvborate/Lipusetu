import React, { useState, useEffect } from 'react';
import { TranscriptionResult, SearchHistoryItem, UserAccount } from '../types';
import { TranscriptionCard } from './TranscriptionCard';
import { db } from '../utils/db';
import {
  Search,
  Star,
  Trash2,
  Download,
  Printer,
  Calendar,
  Filter,
  FileText,
  Clock,
  Sparkles,
  History,
  RotateCcw,
  ArrowRight,
  Database,
  SearchCode
} from 'lucide-react';
import { downloadAsTextFile, printOrSavePdf } from '../utils/export';

interface HistorySectionProps {
  history: TranscriptionResult[];
  onToggleFavorite: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onSelectForStudio: (item: TranscriptionResult) => void;
  currentUser?: UserAccount;
}

export const HistorySection: React.FC<HistorySectionProps> = ({
  history,
  onToggleFavorite,
  onDeleteItem,
  onSelectForStudio,
  currentUser
}) => {
  const [activeView, setActiveView] = useState<'transcriptions' | 'searchHistory'>('transcriptions');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterType, setFilterType] = useState<'all' | 'favorites' | 'image' | 'text'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(history[0]?.id || null);
  const [searchHistoryList, setSearchHistoryList] = useState<SearchHistoryItem[]>([]);

  useEffect(() => {
    loadSearchHistory();
  }, [currentUser]);

  const loadSearchHistory = async () => {
    try {
      const list = await db.getSearchHistory(currentUser?.id);
      setSearchHistoryList(list);
    } catch (e) {
      console.warn('Failed to load search history:', e);
    }
  };

  // Record search in database when user stops typing or submits search
  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      await db.saveSearchQuery(
        currentUser?.id || 'guest',
        searchQuery.trim(),
        'transcription',
        filteredHistory.length
      );
      loadSearchHistory();
    } catch (e) {
      // Ignore
    }
  };

  const handleApplyPastQuery = (pastQuery: string) => {
    setSearchQuery(pastQuery);
    setActiveView('transcriptions');
  };

  const handleDeleteSearchItem = async (id: string) => {
    await db.deleteSearchQuery(id);
    loadSearchHistory();
  };

  const handleClearAllSearchHistory = async () => {
    if (confirm('सर्व शोध इतिहास डेटाबेसमधून साफ करायचा आहे का?')) {
      await db.clearSearchHistory(currentUser?.id);
      loadSearchHistory();
    }
  };

  const filteredHistory = history.filter(item => {
    if (filterType === 'favorites' && !item.isFavorite) return false;
    if (filterType === 'image' && item.sourceType !== 'image') return false;
    if (filterType === 'text' && item.sourceType !== 'text') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDeva = item.devanagariScript.toLowerCase().includes(q);
      const matchModi = item.modiScript.toLowerCase().includes(q);
      const matchModern = item.modernMarathi.toLowerCase().includes(q);
      return matchTitle || matchDeva || matchModi || matchModern;
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-parchment-300">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-heading font-extrabold text-2xl text-ink-dark">
              इतिहास व शोध डेटाबेस (History & Database)
            </h2>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-royal-maroon/10 text-royal-maroon flex items-center gap-1">
              <Database className="w-3 h-3" />
              IndexedDB
            </span>
          </div>
          <p className="text-xs text-ink-muted mt-1">
            तुमच्या खात्यातील सर्व मोडी शोध, लिप्यंतरे व कागदपत्रे डेटाबेसमध्ये कायमस्वरूपी जतन आहेत
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-parchment-200 rounded-2xl border border-parchment-300 text-xs font-bold">
          <button
            onClick={() => setActiveView('transcriptions')}
            className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeView === 'transcriptions'
                ? 'bg-royal-maroon text-parchment-50 shadow-sm'
                : 'text-ink-dark hover:text-royal-maroon'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>जतन लिप्यंतरे ({history.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveView('searchHistory');
              loadSearchHistory();
            }}
            className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeView === 'searchHistory'
                ? 'bg-royal-maroon text-parchment-50 shadow-sm'
                : 'text-ink-dark hover:text-royal-maroon'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>शोध इतिहास ({searchHistoryList.length})</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: TRANSCRIPTIONS */}
      {activeView === 'transcriptions' && (
        <div className="space-y-6">
          {/* Search and Filters Bar */}
          <form onSubmit={handleSearchSubmit} className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => handleSearchChange(e.target.value)}
                placeholder="दस्तऐवज किंवा मराठी शब्दावरून शोधा (उदा. सनद, जमीन, शिवाजी)..."
                className="w-full pl-10 pr-20 py-2.5 rounded-xl bg-white border border-parchment-300 text-xs sm:text-sm text-ink-dark focus:outline-none focus:ring-2 focus:ring-royal-maroon shadow-sm"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-royal-maroon text-white text-[11px] font-bold rounded-lg hover:bg-royal-maroon/90"
              >
                शोधा
              </button>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => setFilterType('all')}
                className={`px-3 py-2 rounded-xl font-medium transition-all ${
                  filterType === 'all'
                    ? 'bg-royal-maroon text-parchment-50 shadow-sm'
                    : 'bg-white hover:bg-parchment-200 text-ink-dark border border-parchment-300'
                }`}
              >
                सर्व ({history.length})
              </button>

              <button
                type="button"
                onClick={() => setFilterType('favorites')}
                className={`px-3 py-2 rounded-xl font-medium transition-all flex items-center gap-1 ${
                  filterType === 'favorites'
                    ? 'bg-royal-maroon text-parchment-50 shadow-sm'
                    : 'bg-white hover:bg-parchment-200 text-ink-dark border border-parchment-300'
                }`}
              >
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span>आवडते</span>
              </button>

              <button
                type="button"
                onClick={() => setFilterType('image')}
                className={`px-3 py-2 rounded-xl font-medium transition-all ${
                  filterType === 'image'
                    ? 'bg-royal-maroon text-parchment-50 shadow-sm'
                    : 'bg-white hover:bg-parchment-200 text-ink-dark border border-parchment-300'
                }`}
              >
                छायाचित्रे
              </button>

              <button
                type="button"
                onClick={() => setFilterType('text')}
                className={`px-3 py-2 rounded-xl font-medium transition-all ${
                  filterType === 'text'
                    ? 'bg-royal-maroon text-parchment-50 shadow-sm'
                    : 'bg-white hover:bg-parchment-200 text-ink-dark border border-parchment-300'
                }`}
              >
                मजकूर
              </button>
            </div>
          </form>

          {/* Results List */}
          {filteredHistory.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-parchment-50 border border-parchment-300 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-parchment-200 text-ink-muted flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-ink-dark">
                कोणतेही दस्तऐवज आढळले नाहीत
              </h3>
              <p className="text-xs text-ink-muted">
                तुमचा शोध शब्द तपासा किंवा नवीन मोडी छायाचित्र जोडून पहिले लिप्यंतर करा.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredHistory.map(item => (
                <div
                  key={item.id}
                  className="bg-parchment-50 border border-parchment-300 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                      className="flex items-center gap-3 cursor-pointer flex-1 min-w-[200px]"
                    >
                      <div className="p-2.5 rounded-xl bg-royal-maroon/10 text-royal-maroon">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-base text-ink-dark hover:text-royal-maroon transition-colors">
                          {item.title}
                        </h4>
                        <div className="text-[11px] text-ink-muted flex items-center gap-2 mt-0.5 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(item.timestamp).toLocaleDateString('mr-IN')}
                          </span>
                          <span>•</span>
                          <span>{item.wordCount} शब्द</span>
                          <span>•</span>
                          <span className="text-emerald-700 font-semibold">{item.confidence}% अचूकता</span>
                          {item.documentCategory && (
                            <span className="px-2 py-0.2 rounded-full bg-royal-maroon/10 text-royal-maroon font-bold text-[10px]">
                              {item.documentCategory}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onToggleFavorite(item.id)}
                        className={`p-2 rounded-xl transition-colors ${
                          item.isFavorite
                            ? 'text-amber-500 bg-amber-50'
                            : 'text-ink-muted hover:text-ink-dark hover:bg-parchment-200'
                        }`}
                        title="आवडते"
                      >
                        <Star className={`w-4 h-4 ${item.isFavorite ? 'fill-amber-400' : ''}`} />
                      </button>

                      <button
                        onClick={() => downloadAsTextFile(item)}
                        className="p-2 rounded-xl text-ink-muted hover:text-ink-dark hover:bg-parchment-200 transition-colors"
                        title="डाउनलोड करा (TXT)"
                      >
                        <Download className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => printOrSavePdf(item)}
                        className="p-2 rounded-xl text-ink-muted hover:text-ink-dark hover:bg-parchment-200 transition-colors"
                        title="प्रिंट किंवा PDF"
                      >
                        <Printer className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(`'${item.title}' हा दस्तऐवज इतिहासामधून हटवायचा आहे का?`)) {
                            onDeleteItem(item.id);
                          }
                        }}
                        className="p-2 rounded-xl text-ink-muted hover:text-rose-700 hover:bg-rose-50 transition-colors"
                        title="हटवा"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Collapsed Snippet */}
                  <div
                    onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                    className="cursor-pointer text-xs font-marathi text-ink-dark/80 bg-white/80 p-3 rounded-2xl border border-parchment-200 line-clamp-2"
                  >
                    {item.modernMarathi || item.devanagariScript}
                  </div>

                  {/* Full Expanded View */}
                  {expandedId === item.id && (
                    <div className="pt-2 animate-in slide-in-from-top-2">
                      <TranscriptionCard
                        result={item}
                        onToggleFavorite={onToggleFavorite}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: SEARCH HISTORY DATABASE LOG */}
      {activeView === 'searchHistory' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-royal-saffron" />
              <span className="font-semibold text-ink-dark">
                वापरकर्त्याच्या प्रत्येक शोधाची नोंद स्थानिक IndexedDB मध्ये सुरक्षित केली जाते.
              </span>
            </div>
            {searchHistoryList.length > 0 && (
              <button
                onClick={handleClearAllSearchHistory}
                className="px-3 py-1 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-bold text-xs transition-colors"
              >
                सर्व शोध इतिहास साफ करा
              </button>
            )}
          </div>

          {searchHistoryList.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-parchment-50 border border-parchment-300 space-y-3">
              <SearchCode className="w-8 h-8 text-ink-muted mx-auto" />
              <h3 className="font-heading font-bold text-lg text-ink-dark">
                अद्याप कोणताही शोध इतिहास नोंदवलेला नाही
              </h3>
              <p className="text-xs text-ink-muted">
                तुम्ही वरच्या शोध पेटीत किंवा शब्दकोशात शोध घेताच येथे स्वयंचलित नोंद होईल.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-parchment-300 shadow-sm overflow-hidden divide-y divide-parchment-200">
              {searchHistoryList.map(item => (
                <div
                  key={item.id}
                  className="p-4 flex items-center justify-between gap-4 hover:bg-parchment-100/60 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                    <div className="p-2 rounded-xl bg-parchment-200 text-royal-maroon">
                      <Search className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-ink-dark flex items-center gap-2">
                        <span>"{item.query}"</span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-parchment-200 text-ink-muted">
                          {item.category === 'transcription' ? 'लिप्यंतर शोध' : item.category === 'lexicon' ? 'शब्दकोश' : 'दस्तऐवज'}
                        </span>
                      </div>
                      <div className="text-[11px] text-ink-muted flex items-center gap-2 mt-0.5">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(item.timestamp).toLocaleString('mr-IN')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApplyPastQuery(item.query)}
                      className="px-3 py-1.5 rounded-xl bg-royal-maroon hover:bg-royal-maroon/90 text-parchment-50 font-bold text-xs flex items-center gap-1 transition-all"
                      title="हा शोध पुन्हा चालवा"
                    >
                      <span>पुन्हा शोधा</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleDeleteSearchItem(item.id)}
                      className="p-2 text-ink-muted hover:text-rose-700 hover:bg-rose-50 rounded-xl transition-colors"
                      title="हटवा"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
