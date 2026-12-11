import React, { useState } from 'react';
import { MODI_CHARACTERS, ARCHAIC_TERMS_DICTIONARY } from '../data/modiKnowledge';
import { ArchaicTerm, ModiCharacter } from '../types';
import {
  BookOpen,
  Search,
  Volume2,
  Sparkles,
  Layers,
  HelpCircle,
  ShieldAlert
} from 'lucide-react';
import { speakMarathi } from '../utils/audio';

export const LexiconSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'alphabet' | 'dictionary'>('alphabet');
  const [alphabetCategory, setAlphabetCategory] = useState<'all' | 'consonant' | 'vowel' | 'matra' | 'numeral'>('consonant');
  const [dictionaryCategory, setDictionaryCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredAlphabet = MODI_CHARACTERS.filter(item => {
    if (alphabetCategory !== 'all' && item.type !== alphabetCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.devanagari.includes(q) ||
        item.english.toLowerCase().includes(q) ||
        item.modi.includes(q)
      );
    }
    return true;
  });

  const filteredDictionary = ARCHAIC_TERMS_DICTIONARY.filter(item => {
    if (dictionaryCategory !== 'all' && item.category !== dictionaryCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.term.includes(q) ||
        item.modernMarathi.toLowerCase().includes(q) ||
        item.englishMeaning.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal-maroon/90 to-royal-saffron/90 rounded-3xl p-6 sm:p-8 text-parchment-50 shadow-parchment-lg">
        <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/20 text-white inline-block mb-2">
          ज्ञानकोश (Modi Lipi Knowledge Base)
        </span>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl">
          मोडी मुळाक्षरे व ऐतिहासिक शब्दकोश
        </h1>
        <p className="text-xs sm:text-sm text-parchment-200 mt-2 max-w-2xl leading-relaxed">
          मोडी लिपीची प्राचीन मुळाक्षरे, स्वर, व्यंजन, बाराखडी तसेच शिवकालीन व पेशवेकालीन प्रशासकीय संज्ञांचा सविस्तर संदर्भ येथे शोधा.
        </p>

        {/* Top Switcher Tabs */}
        <div className="flex gap-2 mt-6">
          <button
            onClick={() => setActiveTab('alphabet')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
              activeTab === 'alphabet'
                ? 'bg-parchment-50 text-royal-maroon shadow-md'
                : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            मोडी मुळाक्षरे (Modi Alphabet)
          </button>

          <button
            onClick={() => setActiveTab('dictionary')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
              activeTab === 'dictionary'
                ? 'bg-parchment-50 text-royal-maroon shadow-md'
                : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            ऐतिहासिक शब्दकोश (Historical Glossary)
          </button>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder={
            activeTab === 'alphabet'
              ? 'अक्षर शोधा (उदा. क, ka)...'
              : 'शब्द शोधा (उदा. सनद, रयत, मोर्तब)...'
          }
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-parchment-300 text-xs sm:text-sm text-ink-dark focus:outline-none focus:ring-2 focus:ring-royal-maroon shadow-sm"
        />
      </div>

      {/* Tab 1: Alphabet Table */}
      {activeTab === 'alphabet' && (
        <div className="space-y-6">
          {/* Sub-categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            {[
              { id: 'consonant', label: 'व्यंजन (Consonants)' },
              { id: 'vowel', label: 'स्वर (Vowels)' },
              { id: 'matra', label: 'मात्रा व खूण (Matras)' },
              { id: 'numeral', label: 'अंक (Numerals)' },
              { id: 'all', label: 'सर्व (All)' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setAlphabetCategory(cat.id as any)}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all whitespace-nowrap ${
                  alphabetCategory === cat.id
                    ? 'bg-royal-maroon text-parchment-50 shadow-sm'
                    : 'bg-white hover:bg-parchment-200 text-ink-dark border border-parchment-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {filteredAlphabet.map((char, index) => (
              <div
                key={index}
                className="p-3 bg-white rounded-2xl border border-parchment-300 shadow-sm hover:shadow-md hover:border-royal-saffron transition-all flex flex-col items-center justify-between text-center group"
              >
                <div className="w-full flex justify-end">
                  <button
                    onClick={() => speakMarathi(char.devanagari)}
                    className="p-1 rounded-md text-ink-muted group-hover:text-royal-maroon hover:bg-parchment-200 transition-colors"
                    title="उच्चार ऐका"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-3xl font-serif text-royal-maroon my-1 group-hover:scale-110 transition-transform">
                  {char.modi}
                </div>

                <div className="border-t border-parchment-200 pt-1.5 w-full">
                  <div className="font-marathi font-bold text-sm text-ink-dark">
                    {char.devanagari}
                  </div>
                  <div className="text-[10px] text-ink-muted">
                    {char.english}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Historical Archaic Marathi Dictionary */}
      {activeTab === 'dictionary' && (
        <div className="space-y-6">
          {/* Sub-categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            {[
              { id: 'all', label: 'सर्व संज्ञा (All Terms)' },
              { id: 'administrative', label: 'दफ्तरी व प्रशासकीय' },
              { id: 'military', label: 'लष्करी व किल्ले' },
              { id: 'revenue', label: 'महसूल व कर प्रणाली' },
              { id: 'honorific', label: 'सन्मान व संबोधन' },
              { id: 'daily', label: 'दैनंदिन व्यवहार' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setDictionaryCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all whitespace-nowrap ${
                  dictionaryCategory === cat.id
                    ? 'bg-royal-maroon text-parchment-50 shadow-sm'
                    : 'bg-white hover:bg-parchment-200 text-ink-dark border border-parchment-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Dictionary Items List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDictionary.map((term, i) => (
              <div
                key={i}
                className="p-5 bg-white rounded-2xl border border-parchment-300 shadow-sm hover:shadow-md transition-all space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-royal-maroon/10 text-royal-maroon">
                      {term.category}
                    </span>
                    <h3 className="font-heading font-bold text-xl text-royal-maroon mt-1">
                      {term.term}
                    </h3>
                  </div>

                  <button
                    onClick={() => speakMarathi(`${term.term}. याचा अर्थ: ${term.modernMarathi}`)}
                    className="p-2 rounded-xl bg-parchment-200 hover:bg-parchment-300 text-ink-dark transition-colors"
                    title="उच्चार व अर्थ ऐका"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div>
                    <span className="font-semibold text-ink-muted">आधुनिक अर्थ: </span>
                    <span className="font-medium text-ink-dark">{term.modernMarathi}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-ink-muted">इंग्रजी अर्थ: </span>
                    <span className="text-ink-dark/90 italic">{term.englishMeaning}</span>
                  </div>
                </div>

                {term.contextExample && (
                  <div className="p-2.5 rounded-xl bg-parchment-100 text-xs border border-parchment-200">
                    <span className="font-semibold text-ink-muted">ऐतिहासिक संदर्भ: </span>
                    <span className="font-serif italic text-ink-dark">"{term.contextExample}"</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

