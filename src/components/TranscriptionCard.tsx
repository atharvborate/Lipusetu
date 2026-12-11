import React, { useState } from 'react';
import { TranscriptionResult, ArchaicTerm } from '../types';
import {
  Volume2,
  VolumeX,
  Copy,
  Check,
  Download,
  Printer,
  Star,
  Sparkles,
  BookOpen,
  Languages,
  ShieldCheck,
  Info,
  Calendar,
  FileText,
  ListOrdered,
  Users,
  MapPin,
  Coins,
  Stamp,
  AlignLeft
} from 'lucide-react';
import { speakMarathi, stopSpeech } from '../utils/audio';
import { copyToClipboard, downloadAsTextFile, printOrSavePdf } from '../utils/export';

interface TranscriptionCardProps {
  result: TranscriptionResult;
  onToggleFavorite?: (id: string) => void;
  compact?: boolean;
}

export const TranscriptionCard: React.FC<TranscriptionCardProps> = ({
  result,
  onToggleFavorite,
  compact = false
}) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [selectedTerm, setSelectedTerm] = useState<ArchaicTerm | null>(null);
  const [activeTab, setActiveTab] = useState<'lineByLine' | 'modern' | 'transcription' | 'entities' | 'words' | 'english'>('lineByLine');

  const handleCopy = async (text: string, field: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2500);
    }
  };

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      const speechContent = `${result.devanagariScript}. याचा सविस्तर अर्थ: ${result.modernMarathi}`;
      speakMarathi(speechContent, 0.9, () => {
        setIsSpeaking(false);
      });
    }
  };

  const hasEntities = result.entities && (
    (result.entities.people && result.entities.people.length > 0) ||
    (result.entities.places && result.entities.places.length > 0) ||
    (result.entities.dates && result.entities.dates.length > 0) ||
    (result.entities.amounts && result.entities.amounts.length > 0) ||
    (result.entities.seals && result.entities.seals.length > 0)
  );

  return (
    <div className="bg-parchment-50 border border-parchment-300 rounded-3xl shadow-parchment p-6 transition-all space-y-5">
      {/* Header bar */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-parchment-200">
        <div className="flex items-start gap-3.5">
          <div className="p-3 bg-gradient-to-br from-royal-maroon to-royal-saffron text-parchment-50 rounded-2xl shadow-sm">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-heading font-extrabold text-ink-dark text-xl leading-tight">
                {result.title}
              </h3>
              {result.documentCategory && (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-royal-maroon/10 text-royal-maroon border border-royal-maroon/20">
                  {result.documentCategory}
                </span>
              )}
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                {result.confidence}% विश्वासार्हता
              </span>
              {result.engineUsed && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-parchment-200 text-ink-muted">
                  इंजिन: {result.engineUsed}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs text-ink-muted mt-1.5 flex-wrap">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(result.timestamp).toLocaleDateString('mr-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </span>
              <span>•</span>
              <span>{result.wordCount} शब्द (Words)</span>
              <span>•</span>
              <span className="text-royal-maroon font-semibold">{result.notes || 'तपशीलवार प्रमाणित दस्तऐवज'}</span>
            </div>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onToggleFavorite && onToggleFavorite(result.id)}
            className={`p-2.5 rounded-xl transition-all ${
              result.isFavorite
                ? 'bg-amber-100 text-amber-600'
                : 'text-ink-muted hover:bg-parchment-200 hover:text-ink-dark'
            }`}
            title={result.isFavorite ? 'आवडत्या सूचीतून काढा' : 'आवडते म्हणून जतन करा'}
          >
            <Star className={`w-4 h-4 ${result.isFavorite ? 'fill-amber-500' : ''}`} />
          </button>

          <button
            onClick={handleToggleSpeech}
            className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 text-xs font-bold ${
              isSpeaking
                ? 'bg-royal-maroon text-parchment-50 animate-pulse'
                : 'bg-parchment-200 hover:bg-parchment-300 text-ink-dark'
            }`}
            title="मराठीत ऐका (Listen Audio)"
          >
            {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{isSpeaking ? 'थांबवा' : 'मराठीत ऐका'}</span>
          </button>

          <button
            onClick={() => downloadAsTextFile(result)}
            className="p-2.5 rounded-xl bg-parchment-200 hover:bg-parchment-300 text-ink-dark transition-all"
            title="मजकूर फाइल डाउनलोड करा (Download TXT)"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={() => printOrSavePdf(result)}
            className="p-2.5 rounded-xl bg-parchment-200 hover:bg-parchment-300 text-ink-dark transition-all"
            title="प्रिंट / PDF जतन करा (Print PDF)"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex items-center gap-1.5 border-b border-parchment-300 pb-2 text-xs overflow-x-auto">
        <button
          onClick={() => setActiveTab('lineByLine')}
          className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
            activeTab === 'lineByLine'
              ? 'bg-royal-maroon text-parchment-50 shadow-sm'
              : 'text-ink-muted hover:text-ink-dark hover:bg-parchment-200'
          }`}
        >
          <ListOrdered className="w-3.5 h-3.5" />
          ओळीनुसार अचूक विश्लेषण (Line-by-Line)
        </button>

        <button
          onClick={() => setActiveTab('modern')}
          className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
            activeTab === 'modern'
              ? 'bg-royal-maroon text-parchment-50 shadow-sm'
              : 'text-ink-muted hover:text-ink-dark hover:bg-parchment-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-royal-gold" />
          सविस्तर सुलभ मराठी अर्थ (Full Meaning)
        </button>

        <button
          onClick={() => setActiveTab('transcription')}
          className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
            activeTab === 'transcription'
              ? 'bg-royal-maroon text-parchment-50 shadow-sm'
              : 'text-ink-muted hover:text-ink-dark hover:bg-parchment-200'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          देवनागरी सलग मजकूर
        </button>

        {hasEntities && (
          <button
            onClick={() => setActiveTab('entities')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'entities'
                ? 'bg-royal-maroon text-parchment-50 shadow-sm'
                : 'text-ink-muted hover:text-ink-dark hover:bg-parchment-200'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            दस्तऐवजातील घटक (Entities)
          </button>
        )}

        {result.wordBreakdown && result.wordBreakdown.length > 0 && (
          <button
            onClick={() => setActiveTab('words')}
            className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'words'
                ? 'bg-royal-maroon text-parchment-50 shadow-sm'
                : 'text-ink-muted hover:text-ink-dark hover:bg-parchment-200'
            }`}
          >
            <AlignLeft className="w-3.5 h-3.5" />
            शब्दशः अर्थ तक्ता (Words)
          </button>
        )}

        <button
          onClick={() => setActiveTab('english')}
          className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
            activeTab === 'english'
              ? 'bg-royal-maroon text-parchment-50 shadow-sm'
              : 'text-ink-muted hover:text-ink-dark hover:bg-parchment-200'
          }`}
        >
          <Languages className="w-3.5 h-3.5" />
          इंग्रजी भाषांतर (English)
        </button>
      </div>

      {/* Tab Panels */}
      <div className="min-h-[220px]">
        {/* Tab 1: Line by Line Breakdown */}
        {activeTab === 'lineByLine' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            {result.lineBreakdown && result.lineBreakdown.length > 0 ? (
              <div className="space-y-3">
                {result.lineBreakdown.map((line, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white border border-parchment-300 shadow-sm hover:border-royal-saffron/70 transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs pb-1.5 border-b border-parchment-200">
                      <span className="font-bold text-royal-maroon flex items-center gap-1.5">
                        <span className="w-6 h-6 rounded-lg bg-royal-maroon/10 flex items-center justify-center text-xs">
                          {line.lineNo || idx + 1}
                        </span>
                        ओळ क्रमांक {line.lineNo || idx + 1}
                      </span>
                      <button
                        onClick={() => handleCopy(line.devanagari, `line_${idx}`)}
                        className="text-ink-muted hover:text-ink-dark p-1 rounded"
                        title="ओळ कॉपी करा"
                      >
                        {copiedField === `line_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    {line.modi && (
                      <div className="font-serif text-2xl text-royal-maroon tracking-wider pt-1 select-text">
                        {line.modi}
                      </div>
                    )}

                    <div className="font-marathi font-bold text-base text-ink-dark select-text">
                      <span className="text-xs text-ink-muted font-normal mr-2">देवनागरी:</span>
                      {line.devanagari}
                    </div>

                    <div className="p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/60 text-xs text-ink-dark font-marathi select-text leading-relaxed">
                      <span className="font-bold text-royal-vermilion mr-1.5">सुलभ अर्थ:</span>
                      {line.modernMarathi}
                    </div>

                    {line.english && (
                      <div className="text-[11px] text-ink-muted italic select-text leading-relaxed">
                        <span className="font-bold not-italic text-ink-muted mr-1.5">English:</span>
                        {line.english}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 bg-white rounded-xl border border-parchment-300 text-sm">
                <div className="font-marathi text-base font-semibold">{result.devanagariScript}</div>
                <div className="mt-2 text-xs text-ink-muted">{result.modernMarathi}</div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Detailed Modern Marathi Meaning */}
        {activeTab === 'modern' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="relative p-6 rounded-2xl bg-amber-50/70 border border-amber-200 shadow-sm space-y-4">
              <button
                onClick={() => handleCopy(result.modernMarathi, 'modern')}
                className="absolute top-4 right-4 p-2 rounded-xl bg-white hover:bg-parchment-100 text-ink-muted hover:text-ink-dark transition-colors shadow-sm"
                title="संपूर्ण अर्थ कॉपी करा"
              >
                {copiedField === 'modern' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>

              <h4 className="font-heading font-bold text-lg text-royal-maroon flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-royal-gold" />
                दस्तऐवजाचा संपूर्ण सुलभ आधुनिक मराठी अर्थ
              </h4>

              <div className="font-marathi text-base text-ink-dark leading-loose select-text whitespace-pre-line pr-8">
                {result.modernMarathi}
              </div>

              {result.detailedAnalysis && (
                <div className="mt-4 pt-4 border-t border-amber-200/80">
                  <h5 className="font-heading font-bold text-xs uppercase tracking-wider text-royal-saffron mb-1">
                    ऐतिहासिक पार्श्वभूमी व महत्त्व (Historical Analysis):
                  </h5>
                  <p className="text-xs text-ink-muted leading-relaxed font-marathi">
                    {result.detailedAnalysis}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Pure Devanagari Transcription */}
        {activeTab === 'transcription' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="relative p-6 rounded-2xl bg-white border border-parchment-300 shadow-sm space-y-3">
              <button
                onClick={() => handleCopy(result.devanagariScript, 'deva')}
                className="absolute top-4 right-4 p-2 rounded-xl bg-parchment-100 hover:bg-parchment-200 text-ink-muted hover:text-ink-dark transition-colors"
                title="देवनागरी कॉपी करा"
              >
                {copiedField === 'deva' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>

              <div className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                शुद्ध देवनागरी मराठी लिप्यंतर (Devanagari Transcript)
              </div>

              <div className="font-marathi text-xl text-ink-dark leading-loose font-medium pr-8 select-text">
                {result.devanagariScript}
              </div>
            </div>

            {result.modiScript && (
              <div className="relative p-6 rounded-2xl bg-white border border-parchment-300 shadow-sm space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-royal-maroon">
                  मोडी युनिकोड सलग लिपी (Modi Script Text)
                </div>
                <div className="font-serif text-2xl text-royal-maroon leading-loose tracking-wider select-text">
                  {result.modiScript}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Extracted Key Entities */}
        {activeTab === 'entities' && result.entities && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in duration-200">
            {result.entities.people && result.entities.people.length > 0 && (
              <div className="p-4 rounded-2xl bg-white border border-parchment-300 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-royal-maroon uppercase">
                  <Users className="w-4 h-4" />
                  व्यक्ती व अधिकारी (People / Officials)
                </div>
                <ul className="text-xs space-y-1 text-ink-dark list-disc list-inside">
                  {result.entities.people.map((p, i) => (
                    <li key={i} className="font-medium">{p}</li>
                  ))}
                </ul>
              </div>
            )}

            {result.entities.places && result.entities.places.length > 0 && (
              <div className="p-4 rounded-2xl bg-white border border-parchment-300 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-royal-saffron uppercase">
                  <MapPin className="w-4 h-4" />
                  गावे, किल्ले व शिवार (Places / Boundaries)
                </div>
                <ul className="text-xs space-y-1 text-ink-dark list-disc list-inside">
                  {result.entities.places.map((p, i) => (
                    <li key={i} className="font-medium">{p}</li>
                  ))}
                </ul>
              </div>
            )}

            {result.entities.amounts && result.entities.amounts.length > 0 && (
              <div className="p-4 rounded-2xl bg-white border border-parchment-300 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-royal-gold uppercase">
                  <Coins className="w-4 h-4" />
                  जमीन क्षेत्रफळ व चलन (Area & Currency)
                </div>
                <ul className="text-xs space-y-1 text-ink-dark list-disc list-inside">
                  {result.entities.amounts.map((p, i) => (
                    <li key={i} className="font-medium">{p}</li>
                  ))}
                </ul>
              </div>
            )}

            {result.entities.seals && result.entities.seals.length > 0 && (
              <div className="p-4 rounded-2xl bg-white border border-parchment-300 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-800 uppercase">
                  <Stamp className="w-4 h-4" />
                  राजमुद्रा व शिक्के (Seals & Attestations)
                </div>
                <ul className="text-xs space-y-1 text-ink-dark list-disc list-inside">
                  {result.entities.seals.map((p, i) => (
                    <li key={i} className="font-medium">{p}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Tab 5: Word-by-Word Breakdown Table */}
        {activeTab === 'words' && result.wordBreakdown && (
          <div className="overflow-x-auto bg-white rounded-2xl border border-parchment-300 shadow-sm p-2 animate-in fade-in duration-200">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-parchment-200 bg-parchment-100/70 text-ink-muted uppercase tracking-wider text-[10px]">
                  <th className="p-3">मोडी वर्ण</th>
                  <th className="p-3">देवनागरी</th>
                  <th className="p-3">आधुनिक मराठी अर्थ</th>
                  <th className="p-3">व्याकरण / दफ्तरी संदर्भ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-parchment-200">
                {result.wordBreakdown.map((wb, i) => (
                  <tr key={i} className="hover:bg-parchment-100/50">
                    <td className="p-3 font-serif text-xl text-royal-maroon">{wb.modi}</td>
                    <td className="p-3 font-marathi font-bold text-sm text-ink-dark">{wb.devanagari}</td>
                    <td className="p-3 font-marathi text-ink-dark">{wb.modern}</td>
                    <td className="p-3 text-[11px] text-ink-muted">{wb.grammaticalNote || 'दफ्तरी संज्ञा'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 6: English Translation */}
        {activeTab === 'english' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="relative p-6 rounded-2xl bg-white border border-parchment-300 shadow-sm space-y-3">
              <button
                onClick={() => handleCopy(result.englishSummary, 'english')}
                className="absolute top-4 right-4 p-2 rounded-xl bg-parchment-100 hover:bg-parchment-200 text-ink-muted hover:text-ink-dark transition-colors"
                title="Copy English text"
              >
                {copiedField === 'english' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>

              <div className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                English Translation & Legal-Administrative Context
              </div>

              <div className="font-body text-sm text-ink-dark/90 leading-relaxed pr-8 select-text italic">
                "{result.englishSummary}"
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Archaic Historical Vocabulary Badges */}
      {result.archaicTermsFound && result.archaicTermsFound.length > 0 && (
        <div className="pt-4 border-t border-parchment-200">
          <div className="text-xs font-bold text-ink-muted mb-2.5 flex items-center gap-1.5">
            <Info className="w-4 h-4 text-royal-saffron" />
            दस्तऐवजात आढळलेल्या महत्त्वाच्या ऐतिहासिक संज्ञा (क्लिक करून अर्थ पहा):
          </div>
          <div className="flex flex-wrap gap-2">
            {result.archaicTermsFound.map((term, i) => (
              <button
                key={i}
                onClick={() => setSelectedTerm(term)}
                className="px-3 py-1.5 rounded-xl bg-royal-gold/15 hover:bg-royal-gold/25 border border-royal-gold/40 text-xs font-semibold text-ink-dark flex items-center gap-1.5 transition-colors group shadow-sm"
              >
                <span className="font-bold text-royal-maroon">{term.term}</span>
                <span className="text-ink-muted text-[11px] group-hover:text-ink-dark">
                  → {term.modernMarathi.split(' ')[0]}...
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Term Modal / Popup */}
      {selectedTerm && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-parchment-50 border border-parchment-400 rounded-3xl max-w-md w-full p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between pb-3 border-b border-parchment-300">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-royal-maroon/10 text-royal-maroon">
                  {selectedTerm.category} संज्ञा
                </span>
                <h4 className="font-heading font-bold text-2xl text-royal-maroon mt-1">
                  {selectedTerm.term}
                </h4>
              </div>
              <button
                onClick={() => setSelectedTerm(null)}
                className="text-ink-muted hover:text-ink-dark p-1.5 rounded-xl hover:bg-parchment-200 text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 py-4 text-xs">
              <div>
                <div className="font-bold text-ink-muted mb-1">आधुनिक मराठी अर्थ (Modern Meaning):</div>
                <div className="font-semibold text-ink-dark text-sm leading-relaxed">
                  {selectedTerm.modernMarathi}
                </div>
              </div>

              <div>
                <div className="font-bold text-ink-muted mb-1">इंग्रजी अर्थ (English Context):</div>
                <div className="text-ink-dark/90 italic leading-relaxed">
                  {selectedTerm.englishMeaning}
                </div>
              </div>

              {selectedTerm.contextExample && (
                <div className="p-3.5 bg-parchment-200/60 rounded-2xl border border-parchment-300">
                  <div className="font-bold text-ink-muted mb-1">ऐतिहासिक संदर्भ उदाहरण:</div>
                  <div className="font-serif italic text-ink-dark">
                    "{selectedTerm.contextExample}"
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setSelectedTerm(null)}
              className="w-full py-3 bg-royal-maroon hover:bg-royal-maroon/90 text-parchment-50 font-bold rounded-2xl transition-all shadow"
            >
              समजले (Got it)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
