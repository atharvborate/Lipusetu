import React from 'react';
import { HistoricalSample } from '../types';
import { HISTORICAL_SAMPLES } from '../data/modiKnowledge';
import {
  Sparkles,
  ArrowRight,
  BookOpen,
  Shield,
  Wifi,
  HardDrive,
  Volume2,
  Scroll,
  Feather,
  CheckCircle2,
  Landmark
} from 'lucide-react';

interface HomePageProps {
  onSelectSampleForStudio: (sample: HistoricalSample) => void;
  onNavigateToStudio: () => void;
  onNavigateToChat: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectSampleForStudio,
  onNavigateToStudio,
  onNavigateToChat
}) => {
  return (
    <div className="space-y-16 animate-in fade-in duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-parchment-200/80 via-parchment-100 to-parchment-50 border border-parchment-300 p-8 sm:p-12 lg:p-16 shadow-parchment-lg">
        {/* Subtle decorative background watermark */}
        <div className="absolute right-[-20px] top-[-20px] text-[220px] font-serif text-royal-maroon/5 select-none pointer-events-none">
          𑘫𑘿𑘨𑘲
        </div>

        <div className="max-w-3xl relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royal-maroon/10 border border-royal-maroon/20 text-royal-maroon text-xs font-bold">
            <Landmark className="w-4 h-4" />
            <span>महाराष्ट्राचा ऐतिहासिक वारसा डिजिटल युगात सुरक्षित</span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-ink-dark leading-[1.15] tracking-tight">
            ऐतिहासिक <span className="text-royal-maroon">मोडी लिपी</span> ते आधुनिक <span className="text-royal-saffron">मराठी</span> भाषांतर
          </h1>

          <p className="font-marathi text-base sm:text-lg text-ink-muted leading-relaxed">
            शिवकाळ, पेशवेकाळ आणि प्राचीन वतन सनदांमधील अगम्य मोडी हस्तलिखिते आता प्रत्येकासाठी सुलभ! छायाचित्र अपलोड करा किंवा मजकूर टाईप करा आणि मिळवा तत्काळ देवनागरी लिप्यंतर, सुलभ मराठी अर्थ व ध्वनी वाचन.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onNavigateToStudio}
              className="px-7 py-4 rounded-2xl bg-royal-maroon hover:bg-royal-maroon/90 text-parchment-50 font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-lg shadow-royal-maroon/25 hover:shadow-xl transition-all"
            >
              <Sparkles className="w-5 h-5 text-royal-gold" />
              <span>आताच लिप्यंतर सुरू करा</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onNavigateToChat}
              className="px-6 py-4 rounded-2xl bg-white hover:bg-parchment-200 border border-parchment-400 text-ink-dark font-semibold text-sm sm:text-base flex items-center gap-2 transition-all shadow-sm"
            >
              <Feather className="w-5 h-5 text-royal-saffron" />
              <span>LipiSetu संवाद सहाय्यक</span>
            </button>
          </div>

          {/* Key Trust Signals */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-parchment-300 text-xs">
            <div className="flex items-center gap-2 text-ink-dark">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>१००% मोफत व सर्वांसाठी</span>
            </div>
            <div className="flex items-center gap-2 text-ink-dark">
              <Wifi className="w-4 h-4 text-royal-saffron" />
              <span>ऑफलाइन कार्यक्षम</span>
            </div>
            <div className="flex items-center gap-2 text-ink-dark">
              <HardDrive className="w-4 h-4 text-royal-maroon" />
              <span>स्थानिक सुरक्षित साठा</span>
            </div>
            <div className="flex items-center gap-2 text-ink-dark">
              <Volume2 className="w-4 h-4 text-royal-gold" />
              <span>मराठी ध्वनी वाचन</span>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Manuscripts Archive Gallery */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-royal-maroon flex items-center gap-1.5">
              <Scroll className="w-4 h-4" />
              ऐतिहासिक दस्तऐवज दालन (Historical Archives)
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink-dark mt-1">
              अस्सल ऐतिहासिक नमुना हस्तलिखिते
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted mt-1">
              खालीलपैकी कोणताही दस्तऐवज निवडून आमची मोडी लिप्यंतर प्रणाली थेट तपासा
            </p>
          </div>

          <button
            onClick={onNavigateToStudio}
            className="text-xs font-bold text-royal-maroon hover:underline flex items-center gap-1"
          >
            सर्व नमुने स्टुडिओमध्ये उघडा
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HISTORICAL_SAMPLES.map((sample) => (
            <div
              key={sample.id}
              className="group bg-parchment-50 border border-parchment-300 rounded-2xl overflow-hidden shadow-parchment hover:shadow-parchment-lg transition-all flex flex-col justify-between"
            >
              {/* Document Image Thumbnail */}
              <div className="relative h-48 overflow-hidden bg-parchment-200/60 p-2 flex items-center justify-center border-b border-parchment-300">
                <img
                  src={sample.sampleImageUrl}
                  alt={sample.title}
                  className="max-h-full w-auto object-contain rounded shadow-sm group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-royal-maroon/90 text-parchment-50 text-[10px] font-semibold">
                  {sample.confidenceScore}% अचूकता
                </div>
              </div>

              {/* Document Meta */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="text-[10px] font-semibold text-royal-saffron uppercase tracking-wider">
                    {sample.era.split(' ')[0]}
                  </div>
                  <h3 className="font-heading font-bold text-base text-ink-dark group-hover:text-royal-maroon transition-colors line-clamp-2 mt-0.5">
                    {sample.titleMarathi}
                  </h3>
                  <p className="text-xs text-ink-muted line-clamp-2 mt-1">
                    {sample.descriptionMarathi}
                  </p>
                </div>

                <div className="pt-3 border-t border-parchment-200">
                  <div className="text-[11px] font-marathi font-medium text-ink-dark truncate mb-2">
                    देवनागरी: "{sample.devanagariText.slice(0, 35)}..."
                  </div>

                  <button
                    onClick={() => onSelectSampleForStudio(sample)}
                    className="w-full py-2 px-3 rounded-xl bg-parchment-200 group-hover:bg-royal-maroon group-hover:text-parchment-50 text-ink-dark text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>तपासा व भाषांतर पहा</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why LipiSetu / What It Solves Section */}
      <section className="bg-white/80 rounded-3xl border border-parchment-300 p-8 sm:p-10 shadow-sm space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-royal-saffron uppercase tracking-wider">
            समस्या व उपाय (What It Solves)
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink-dark">
            मोडी लिपीचे महत्त्व आणि LipiSetu चे योगदान
          </h2>
          <p className="text-xs sm:text-sm text-ink-muted">
            महाराष्ट्रात लक्षावधी कागदपत्रे मोडी लिपीत उपलब्ध आहेत, परंतु आज ती वाचू शकणारे तज्ज्ञ फार कमी आहेत.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-parchment-100/70 border border-parchment-300 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-royal-maroon/10 text-royal-maroon flex items-center justify-center font-bold">
              १
            </div>
            <h3 className="font-heading font-bold text-lg text-ink-dark">
              कौटुंबिक ७/१२ व जमिनीचे वतन
            </h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              आपल्या पूर्वजांच्या जमिनीच्या नोंदी, इनाम सनदा व वारसा हक्काचे कागदपत्र मोडीत असल्यामुळे समजणे अवघड होते. LipiSetu मुळे सामान्य शेतकरी व कुटुंबे हे कागदपत्र स्वतः वाचू शकतात.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-parchment-100/70 border border-parchment-300 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-royal-saffron/10 text-royal-saffron flex items-center justify-center font-bold">
              २
            </div>
            <h3 className="font-heading font-bold text-lg text-ink-dark">
              इतिहास संशोधक व विद्यार्थ्यांसाठी
            </h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              पुणे पेशवे दफ्तर, तंजावर सरस्वती महाल व भारत इतिहास संशोधक मंडळातील कागदपत्रांचे लिप्यंतर करण्यासाठी मोडी तज्ज्ञ तासन् तास लागतात. येथे सेकंदात संदर्भ मिळतो.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-parchment-100/70 border border-parchment-300 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-royal-gold/10 text-royal-gold flex items-center justify-center font-bold">
              ३
            </div>
            <h3 className="font-heading font-bold text-lg text-ink-dark">
              सांस्कृतिक वारसा संवर्धन
            </h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              मोडी ही महाराष्ट्राची स्वाभिमानी लिपी आहे. नवीन पिढीला ही लिपी शिकण्यासाठी आणि जुने मराठी शब्द समजण्यासाठी LipiSetu आभासी कीबोर्ड व शब्दकोश पुरवतो.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-royal-maroon to-royal-vermilion rounded-3xl p-8 sm:p-12 text-center text-parchment-50 shadow-parchment-lg space-y-4">
        <h2 className="font-heading font-black text-2xl sm:text-3xl">
          तुमच्याकडे जुने मोडी पत्र किंवा कागदपत्र आहे का?
        </h2>
        <p className="text-xs sm:text-sm text-parchment-200 max-w-xl mx-auto leading-relaxed">
          आताच मोबाइल किंवा कॉम्प्युटरवरून छायाचित्र जोडा आणि इतिहास जिवंत होताना पहा. इंटरनेट नसले तरी आमची प्रणाली अखंड चालेल.
        </p>
        <div className="pt-2">
          <button
            onClick={onNavigateToStudio}
            className="px-8 py-3.5 bg-parchment-50 hover:bg-parchment-100 text-royal-maroon font-bold text-sm rounded-2xl shadow-lg transition-all"
          >
            छायाचित्र जोडून सुरू करा
          </button>
        </div>
      </section>
    </div>
  );
};

