import React, { useState } from 'react';
import { MODI_CHARACTERS } from '../data/modiKnowledge';
import { ModiCharacter } from '../types';
import { Keyboard, X, Sparkles, Volume2 } from 'lucide-react';
import { speakMarathi } from '../utils/audio';

interface ModiKeyboardProps {
  onInsertChar: (char: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const ModiKeyboard: React.FC<ModiKeyboardProps> = ({ onInsertChar, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'vowel' | 'consonant' | 'matra' | 'numeral'>('consonant');

  if (!isOpen) return null;

  const filteredChars = MODI_CHARACTERS.filter(item => {
    if (activeTab === 'all') return true;
    return item.type === activeTab;
  });

  const specialSymbols = [
    { label: 'श्री (Shrī)', modi: '𑘫𑘿𑘨𑘲', devanagari: 'श्री' },
    { label: 'मोर्तब (Seal)', modi: '𑘦𑘻𑘨𑘿𑘝𑘤', devanagari: 'मोर्तब' },
    { label: 'दफ्तरी पूर्णविराम (।)', modi: ' | ', devanagari: '।' },
    { label: 'दुहेरी दंड (॥)', modi: ' || ', devanagari: '॥' }
  ];

  return (
    <div className="bg-parchment-50 border border-parchment-400/80 rounded-2xl shadow-parchment-lg p-4 my-4 animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="flex items-center justify-between pb-3 border-b border-parchment-300">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-royal-saffron/10 text-royal-saffron rounded-lg">
            <Keyboard className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-heading font-bold text-ink-dark text-base flex items-center gap-1.5">
              मोडी आभासी कीबोर्ड <span className="text-xs font-normal text-ink-muted">(Virtual Modi Keyboard)</span>
            </h4>
            <p className="text-xs text-ink-muted">अक्षरावर क्लिक करून मजकुरात थेट मोडी युनिकोड वर्ण जोडा</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 text-ink-muted hover:text-ink-dark hover:bg-parchment-200 rounded-lg transition-colors"
          title="कीबोर्ड बंद करा"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-1.5 my-3 overflow-x-auto pb-1 text-xs">
        {[
          { key: 'consonant', label: 'व्यंजन (Consonants)' },
          { key: 'vowel', label: 'स्वर (Vowels)' },
          { key: 'matra', label: 'मात्रा व खूण (Matras)' },
          { key: 'numeral', label: 'अंक (Numerals)' },
          { key: 'all', label: 'सर्व (All)' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all ${
              activeTab === tab.key
                ? 'bg-royal-maroon text-parchment-50 shadow-sm'
                : 'bg-parchment-200/70 text-ink-dark hover:bg-parchment-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid of Characters */}
      <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-11 gap-2 max-h-56 overflow-y-auto p-1">
        {filteredChars.map((item, idx) => (
          <button
            key={idx}
            onClick={() => onInsertChar(item.modi)}
            className="group relative flex flex-col items-center justify-center p-2 rounded-xl bg-white/80 hover:bg-parchment-200 border border-parchment-300 hover:border-royal-saffron shadow-sm hover:shadow transition-all text-center"
            title={`${item.devanagari} (${item.english})`}
          >
            <span className="text-2xl font-serif text-royal-maroon group-hover:scale-110 transition-transform">
              {item.modi}
            </span>
            <span className="text-[10px] font-marathi text-ink-muted group-hover:text-ink-dark mt-0.5">
              {item.devanagari}
            </span>
          </button>
        ))}
      </div>

      {/* Special Historical Words / Ligatures */}
      <div className="mt-3 pt-3 border-t border-parchment-300">
        <div className="text-xs font-semibold text-ink-muted mb-2 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-royal-gold" />
          ऐतिहासिक दफ्तरी जोडणी व चिन्हे:
        </div>
        <div className="flex flex-wrap gap-2">
          {specialSymbols.map((sym, i) => (
            <button
              key={i}
              onClick={() => onInsertChar(sym.modi)}
              className="px-2.5 py-1 text-xs rounded-lg bg-parchment-200/90 hover:bg-royal-gold/20 hover:border-royal-gold border border-parchment-400/50 font-medium text-ink-dark flex items-center gap-1.5 transition-colors"
            >
              <span className="text-royal-maroon font-serif">{sym.modi}</span>
              <span className="text-ink-muted">({sym.label})</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

