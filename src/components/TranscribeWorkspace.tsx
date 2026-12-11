import React, { useState, useRef } from 'react';
import { TranscriptionResult, HistoricalSample, UserAccount } from '../types';
import { HISTORICAL_SAMPLES } from '../data/modiKnowledge';
import { transcribeModiImage, transcribeModiText, ProgressStep } from '../utils/ocrEngine';
import { ImageViewerControls } from './ImageViewerControls';
import { TranscriptionCard } from './TranscriptionCard';
import { ModiKeyboard } from './ModiKeyboard';
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  Sparkles,
  RefreshCw,
  Keyboard,
  Key,
  FolderOpen,
  ArrowRight,
  SlidersHorizontal,
  Bot,
  Cpu
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface TranscribeWorkspaceProps {
  onSaveToHistory: (result: TranscriptionResult) => void;
  initialSample?: HistoricalSample | null;
  user?: UserAccount;
  onUpdateApiKey?: (key: string) => void;
}

export const TranscribeWorkspace: React.FC<TranscribeWorkspaceProps> = ({
  onSaveToHistory,
  initialSample,
  user,
  onUpdateApiKey
}) => {
  const [inputMode, setInputMode] = useState<'image' | 'text'>('image');
  const [selectedImage, setSelectedImage] = useState<string>(
    initialSample ? initialSample.sampleImageUrl : HISTORICAL_SAMPLES[0].sampleImageUrl
  );
  const [selectedSampleTitle, setSelectedSampleTitle] = useState<string>(
    initialSample ? initialSample.titleMarathi : HISTORICAL_SAMPLES[0].titleMarathi
  );
  const [documentCategoryHint, setDocumentCategoryHint] = useState<string>('auto');
  const [apiKey, setApiKey] = useState<string>(user?.geminiApiKey || '');
  const [showApiSettings, setShowApiSettings] = useState<boolean>(false);
  const [customText, setCustomText] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [progress, setProgress] = useState<ProgressStep | null>(null);
  const [currentResult, setCurrentResult] = useState<TranscriptionResult | null>(null);
  const [showKeyboard, setShowKeyboard] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleStartImageTranscription = async () => {
    if (!selectedImage) return;
    setIsProcessing(true);
    setProgress(null);

    try {
      const result = await transcribeModiImage(
        selectedImage,
        (p) => {
          setProgress(p);
        },
        {
          apiKey: apiKey.trim(),
          documentCategoryHint,
          forceEngine: apiKey.trim() ? 'ai-vision' : 'local-ocr'
        }
      );
      setCurrentResult(result);
      onSaveToHistory(result);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Ignore
      }
    } catch (err: any) {
      alert(`लिप्यंतर प्रक्रियेत त्रुटी: ${err?.message || 'कृपया पुन्हा प्रयत्न करा.'}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleStartTextTranscription = async () => {
    if (!customText.trim()) return;
    setIsProcessing(true);
    setProgress(null);

    try {
      const result = await transcribeModiText(customText, (p) => {
        setProgress(p);
      });
      setCurrentResult(result);
      onSaveToHistory(result);
    } catch (err) {
      alert('मजकूर लिप्यंतर करण्यात अडचण आली.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setSelectedImage(base64);
      setSelectedSampleTitle(file.name);
      setCurrentResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleSelectSample = (sample: HistoricalSample) => {
    setSelectedImage(sample.sampleImageUrl);
    setSelectedSampleTitle(sample.titleMarathi);
    setCurrentResult(null);
  };

  const presetTexts = [
    { label: 'छत्रपती शिवाजी राजमुद्रा', modi: '𑘫𑘿𑘨𑘲 𑘨𑘰𑘕𑘦𑘳𑘟𑘿𑘨𑘰 𑘤𑘲𑘨𑘰𑘕𑘝𑘹 | 𑘨𑘧𑘝𑘹𑘭 𑘄𑘢𑘟𑘿𑘨𑘪 𑘡 𑘮𑘻𑘪𑘰 |' },
    { label: 'पेशवे खलिता हुकूम', modi: '𑘫𑘿𑘨𑘲𑘦𑘽𑘝 𑘢𑘹𑘫𑘪𑘹 𑘢𑘝𑘿𑘨 | 𑘎𑘲𑘩𑘿𑘩𑘹𑘟𑘰𑘨𑘰𑘭 𑘝𑘰𑘎𑘲𑘟 𑘎𑘹𑘩𑘲 𑘕𑘰𑘝𑘹 | 𑘨𑘳𑘕𑘳 𑘎𑘰𑘨𑘎𑘳𑘡 |' },
    { label: 'वतन इनाम सनद', modi: '𑘎𑘟𑘲𑘦 𑘪𑘝𑘡 𑘭𑘡𑘟 𑘢𑘝𑘿𑘨 | 𑘕𑘦𑘲𑘡 𑘂𑘡𑘰𑘦 𑘟𑘲𑘩𑘲 𑘀𑘭𑘳𑘡 𑘓𑘼𑘞𑘰𑘂 𑘎𑘨 𑘡𑘰𑘮𑘲 |' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Studio Banner */}
      <div className="bg-gradient-to-r from-royal-maroon via-royal-saffron to-amber-700 rounded-3xl p-6 sm:p-8 text-parchment-50 shadow-parchment-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 opacity-10 pointer-events-none text-9xl font-serif">
          𑘦𑘻𑘚𑘲
        </div>
        <div className="max-w-3xl relative z-10">
          <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/20 border border-white/30 text-white inline-block mb-3">
            LipiSetu • Bridging the Past with the Present.
          </span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl leading-tight">
            मोडी लिपी ते मराठी अचूक भाषांतर केंद्र
          </h1>
          <p className="text-parchment-200 text-xs sm:text-sm mt-2 leading-relaxed">
            इथे कोणत्याही ऐतिहासिक मोडी कागदपत्राचे छायाचित्र जोडून मिळवा ओळीनुसार अचूक देवनागरी लिप्यंतर, सविस्तर सुलभ मराठी अर्थ, ऐतिहासिक घटकांची यादी (व्यक्ती, शहरे, शिक्के) आणि ध्वनी वाचन!
          </p>

          {/* Mode Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button
              onClick={() => setInputMode('image')}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
                inputMode === 'image'
                  ? 'bg-parchment-50 text-royal-maroon shadow-md'
                  : 'bg-white/15 hover:bg-white/25 text-white'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              दस्तऐवज छायाचित्र (Image Analysis)
            </button>

            <button
              onClick={() => setInputMode('text')}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
                inputMode === 'text'
                  ? 'bg-parchment-50 text-royal-maroon shadow-md'
                  : 'bg-white/15 hover:bg-white/25 text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              मोडी मजकूर इनपुट (Text Transcribe)
            </button>

            {/* AI Settings Toggle */}
            <button
              onClick={() => setShowApiSettings(!showApiSettings)}
              className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs flex items-center gap-1.5 transition-colors border border-white/20 ml-auto"
              title="Google Gemini AI Vision की प्रविष्ट करा"
            >
              <Bot className="w-4 h-4 text-royal-gold" />
              <span>{apiKey ? 'AI Vision जोडलेले ✓' : 'AI Vision पर्याय (पर्यायी)'}</span>
            </button>
          </div>

          {/* Collapsible AI API Key Settings Bar */}
          {showApiSettings && (
            <div className="mt-4 p-4 rounded-2xl bg-black/30 backdrop-blur-md border border-white/20 text-xs space-y-2 animate-in slide-in-from-top-2">
              <div className="font-bold flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-parchment-100">
                  <Key className="w-4 h-4 text-royal-gold" />
                  Google Gemini AI Vision Key (अत्यंत अचूक हस्ताक्षरासाठी पर्यायी):
                </span>
                <span className="text-[10px] text-parchment-300">१००% स्थानिक व सुरक्षित</span>
              </div>
              <p className="text-[11px] text-parchment-200">
                जर तुमच्याकडे Gemini API Key असेल तर ती येथे प्रविष्ट करा. प्रणाली Google च्या प्रगत मल्टिमोडल मॉडेलद्वारे प्रत्येक मोडी ओळीचे व शब्दाचे सूक्ष्म विश्लेषण करेल. (किल्ली नसल्यास आमचे प्रगत स्थानिक OCR इंजिन काम करेल.)
              </p>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={apiKey}
                  onChange={e => {
                    setApiKey(e.target.value);
                    if (onUpdateApiKey) onUpdateApiKey(e.target.value);
                  }}
                  placeholder="AIzaSy... (Gemini API Key)"
                  className="flex-1 px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-royal-gold text-xs font-mono"
                />
                <button
                  onClick={() => setShowApiSettings(false)}
                  className="px-4 py-2 bg-royal-gold text-ink-dark font-bold rounded-xl hover:bg-royal-gold/90 transition-colors"
                >
                  जतन करा
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Input Panel */}
        <div className="lg:col-span-6 space-y-6">
          {inputMode === 'image' ? (
            <div className="space-y-4">
              {/* Preset Sample Selector Bar */}
              <div className="p-4 rounded-2xl bg-white/80 border border-parchment-300 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-ink-muted uppercase tracking-wider flex items-center gap-1.5">
                    <FolderOpen className="w-4 h-4 text-royal-saffron" />
                    ऐतिहासिक नमुना दस्तऐवज (Preset Samples)
                  </span>
                  <span className="text-[11px] text-ink-muted">क्लिक करून तपासा</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {HISTORICAL_SAMPLES.map(sample => (
                    <button
                      key={sample.id}
                      onClick={() => handleSelectSample(sample)}
                      className={`p-2.5 rounded-xl text-left border text-xs transition-all ${
                        selectedImage === sample.sampleImageUrl
                          ? 'bg-royal-maroon/10 border-royal-maroon text-royal-maroon font-bold shadow-sm'
                          : 'bg-parchment-100 hover:bg-parchment-200 border-parchment-300 text-ink-dark'
                      }`}
                    >
                      <div className="truncate">{sample.titleMarathi.split(' ')[0]} {sample.titleMarathi.split(' ')[1]}</div>
                      <div className="text-[10px] text-ink-muted truncate">{sample.era.split(' ')[0]}</div>
                    </button>
                  ))}
                </div>

                {/* Document Type Classification Selector */}
                <div className="pt-2 border-t border-parchment-200 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-ink-dark flex items-center gap-1">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-royal-maroon" />
                    दस्तऐवज प्रकार:
                  </span>
                  <select
                    value={documentCategoryHint}
                    onChange={e => setDocumentCategoryHint(e.target.value)}
                    className="text-xs px-2.5 py-1.5 rounded-xl bg-parchment-100 border border-parchment-300 text-ink-dark font-medium focus:outline-none focus:ring-1 focus:ring-royal-maroon"
                  >
                    <option value="auto">स्वयंचलित ओळख (Auto Detect)</option>
                    <option value="सनद">जमीन वतन / ७-१२ / इनाम सनद</option>
                    <option value="खलिता">राजकीय फर्मान / लष्करी खलिता</option>
                    <option value="महजर">महजर / कोर्ट न्यायनिवाडा</option>
                  </select>
                </div>
              </div>

              {/* Manuscript Canvas Viewer with Zoom and Contrast filters */}
              <ImageViewerControls
                imageUrl={selectedImage}
                title={selectedSampleTitle}
              />

              {/* Upload Custom Image Button & Action Bar */}
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 min-w-[200px] py-3.5 px-4 rounded-2xl bg-white hover:bg-parchment-200 border-2 border-dashed border-parchment-400 text-ink-dark font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-sm group"
                >
                  <UploadCloud className="w-5 h-5 text-royal-saffron group-hover:scale-110 transition-transform" />
                  <span>तुमचे स्वतःचे मोडी छायाचित्र जोडा</span>
                </button>

                <button
                  onClick={handleStartImageTranscription}
                  disabled={isProcessing}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-royal-maroon hover:bg-royal-maroon/90 text-parchment-50 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>सखोल विश्लेषण सुरू आहे...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-royal-gold" />
                      <span>अचूक व सविस्तर भाषांतर करा</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* Text Input Mode */
            <div className="space-y-4">
              <div className="bg-white/90 p-5 rounded-2xl border border-parchment-300 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-ink-dark uppercase tracking-wider">
                    मोडी युनिकोड मजकूर किंवा वाक्य (Modi Text Input)
                  </label>
                  <button
                    onClick={() => setShowKeyboard(!showKeyboard)}
                    className="text-xs font-semibold text-royal-maroon hover:underline flex items-center gap-1"
                  >
                    <Keyboard className="w-3.5 h-3.5" />
                    {showKeyboard ? 'कीबोर्ड लपवा' : 'आभासी कीबोर्ड उघडा'}
                  </button>
                </div>

                <textarea
                  rows={6}
                  value={customText}
                  onChange={e => setCustomText(e.target.value)}
                  placeholder="येथे मोडी लिपीतील मजकूर पेस्ट करा किंवा खालील कीबोर्डने टाईप करा..."
                  className="w-full p-4 rounded-xl border border-parchment-300 bg-parchment-50/50 text-ink-dark font-serif text-lg leading-relaxed focus:outline-none focus:ring-2 focus:ring-royal-maroon shadow-inner"
                />

                {/* Preset Modi Sentences */}
                <div>
                  <div className="text-[11px] font-semibold text-ink-muted mb-1.5">
                    नमुना मोडी वाक्ये (Sample Sentences):
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {presetTexts.map((pt, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCustomText(pt.modi)}
                        className="px-2.5 py-1 rounded-lg bg-parchment-200 hover:bg-parchment-300 text-[11px] text-ink-dark font-medium border border-parchment-300 transition-colors"
                      >
                        {pt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleStartTextTranscription}
                  disabled={isProcessing || !customText.trim()}
                  className="w-full py-3.5 rounded-2xl bg-royal-maroon hover:bg-royal-maroon/90 text-parchment-50 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>लिप्यंतर होत आहे...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-royal-gold" />
                      <span>देवनागरी व सुलभ मराठीत रूपांतर करा</span>
                    </>
                  )}
                </button>
              </div>

              {/* Embedded Keyboard */}
              <ModiKeyboard
                isOpen={showKeyboard}
                onClose={() => setShowKeyboard(false)}
                onInsertChar={c => setCustomText(prev => prev + c)}
              />
            </div>
          )}

          {/* Real-time Progress Pipeline Indicator */}
          {isProcessing && progress && (
            <div className="p-5 rounded-2xl bg-parchment-50 border border-royal-gold/60 shadow-parchment-lg space-y-3 animate-in fade-in duration-200">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-royal-maroon flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-royal-saffron" />
                  टप्पा {progress.step}/५: {progress.label}
                </span>
                <span className="font-mono font-bold text-royal-maroon">{progress.percent}%</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-parchment-300 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-royal-maroon via-royal-saffron to-emerald-600 transition-all duration-300 ease-out"
                  style={{ width: `${progress.percent}%` }}
                />
              </div>

              <div className="text-xs text-ink-muted leading-relaxed font-marathi">
                {progress.detail}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Transcription Output & Analysis */}
        <div className="lg:col-span-6 space-y-6">
          {currentResult ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                    तपशीलवार विश्लेषण सिद्ध झाले (Detailed Result Ready)
                  </span>
                </div>
                <span className="text-xs text-ink-muted font-mono">
                  {currentResult.processingTimeMs}ms
                </span>
              </div>

              <TranscriptionCard
                result={currentResult}
                onToggleFavorite={id => {
                  setCurrentResult(prev => prev ? { ...prev, isFavorite: !prev.isFavorite } : null);
                }}
              />
            </div>
          ) : (
            /* Idle Placeholder */
            <div className="h-full min-h-[440px] rounded-3xl border-2 border-dashed border-parchment-400/80 bg-parchment-200/40 p-8 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-3xl bg-royal-maroon/10 text-royal-maroon flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-royal-saffron" />
              </div>
              <h3 className="font-heading font-bold text-xl text-ink-dark">
                सविस्तर व अचूक भाषांतर येथे दर्शविले जाईल
              </h3>
              <p className="text-xs sm:text-sm text-ink-muted max-w-md mt-2 leading-relaxed">
                डाव्या बाजूला नमुना दस्तऐवज निवडा किंवा स्वतःचे हस्तलिखित छायाचित्र जोडून <strong>"अचूक व सविस्तर भाषांतर करा"</strong> बटनावर क्लिक करा.
              </p>

              <button
                onClick={handleStartImageTranscription}
                className="mt-6 px-6 py-3 rounded-xl bg-royal-maroon text-parchment-50 font-bold text-xs sm:text-sm flex items-center gap-2 hover:bg-royal-maroon/90 shadow transition-all"
              >
                <span>नमुना दस्तऐवज त्वरित तपासा</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
