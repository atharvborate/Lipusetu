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
  Landmark,
  Lock,
  LogIn,
  UserPlus,
  HelpCircle,
  FileCheck,
  Cpu,
  ChevronDown
} from 'lucide-react';

interface LandingPageProps {
  onGoToLogin: () => void;
  onGoToRegister: () => void;
  onSelectSamplePreview: (sample: HistoricalSample) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onGoToLogin,
  onGoToRegister,
  onSelectSamplePreview
}) => {
  return (
    <div className="space-y-16 animate-in fade-in duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-parchment-200/90 via-parchment-100 to-parchment-50 border border-parchment-300 p-8 sm:p-12 lg:p-16 shadow-parchment-lg">
        {/* Subtle decorative watermark */}
        <div className="absolute right-[-20px] top-[-20px] text-[220px] font-serif text-royal-maroon/5 select-none pointer-events-none">
          𑘫𑘿𑘨𑘲
        </div>

        <div className="max-w-3xl relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royal-maroon/10 border border-royal-maroon/20 text-royal-maroon text-xs font-bold">
            <Landmark className="w-4 h-4" />
            <span>LipiSetu • Bridging the Past with the Present.</span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-ink-dark leading-[1.15] tracking-tight">
            ऐतिहासिक <span className="text-royal-maroon">मोडी लिपी</span> ते आधुनिक <span className="text-royal-saffron">मराठी</span> भाषांतर
          </h1>

          <p className="font-marathi text-base sm:text-lg text-ink-muted leading-relaxed">
            शिवकाळ, पेशवेकाळ आणि पूर्वजांच्या कौटुंबिक ७/१२ इनाम सनदांमधील अगम्य मोडी हस्तलिखिते आता एका क्लिकवर समजून घ्या! अचूक ओळीनुसार भाषांतर, शब्दकोश आणि सुरक्षित स्थानिक डेटाबेस.
          </p>

          {/* Call to action buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onGoToRegister}
              className="px-7 py-4 rounded-2xl bg-royal-maroon hover:bg-royal-maroon/90 text-parchment-50 font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-lg shadow-royal-maroon/25 hover:shadow-xl transition-all group"
            >
              <UserPlus className="w-5 h-5 text-royal-gold" />
              <span>मोफत खाते तयार करा व भाषांतर सुरू करा</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onGoToLogin}
              className="px-6 py-4 rounded-2xl bg-white hover:bg-parchment-200 border border-parchment-400 text-ink-dark font-semibold text-sm sm:text-base flex items-center gap-2 transition-all shadow-sm"
            >
              <LogIn className="w-5 h-5 text-royal-maroon" />
              <span>आधीच खाते आहे? लॉगिन करा</span>
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-parchment-300 text-xs">
            <div className="flex items-center gap-2 text-ink-dark">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>१००% मोफत व सर्वांसाठी</span>
            </div>
            <div className="flex items-center gap-2 text-ink-dark">
              <Cpu className="w-4 h-4 text-royal-saffron" />
              <span>Gemini 3.5 AI Vision</span>
            </div>
            <div className="flex items-center gap-2 text-ink-dark">
              <HardDrive className="w-4 h-4 text-royal-maroon" />
              <span>सुरक्षित IndexedDB डेटाबेस</span>
            </div>
            <div className="flex items-center gap-2 text-ink-dark">
              <Volume2 className="w-4 h-4 text-royal-gold" />
              <span>मराठी ध्वनी वाचन</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Authentication Lock Preview */}
      <section className="bg-white rounded-3xl border border-parchment-300 p-8 sm:p-10 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-parchment-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-royal-maroon flex items-center gap-1.5">
              <Lock className="w-4 h-4" />
              सुरक्षित भाषांतर मंच (Protected Workspace)
            </span>
            <h2 className="font-heading font-extrabold text-2xl text-ink-dark mt-1">
              दस्तऐवज भाषांतर करण्यासाठी खाते का आवश्यक आहे?
            </h2>
          </div>

          <button
            onClick={onGoToLogin}
            className="px-5 py-2.5 rounded-xl bg-royal-maroon text-parchment-50 font-bold text-xs flex items-center gap-1.5 shadow"
          >
            <LogIn className="w-4 h-4" />
            <span>लॉगिन / नोंदणी करा</span>
          </button>
        </div>

        {/* Feature Teaser Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-parchment-100/70 border border-parchment-300 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-royal-maroon/10 text-royal-maroon flex items-center justify-center font-bold">
              १
            </div>
            <h3 className="font-heading font-bold text-base text-ink-dark">
              वैयक्तिक शोध इतिहास जतन
            </h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              तुम्ही शोधलेले सर्व मोडी शब्द, दस्तऐवज आणि तारखा तुमच्या खात्यातील डेटाबेसमध्ये कायमस्वरूपी सुरक्षित राहतात.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-parchment-100/70 border border-parchment-300 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-royal-saffron/10 text-royal-saffron flex items-center justify-center font-bold">
              २
            </div>
            <h3 className="font-heading font-bold text-base text-ink-dark">
              कौटुंबिक कागदपत्रांचे संरक्षण
            </h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              तुमचे स्वतःचे ७/१२, सनदा व खाजगी पत्रे सुरक्षित राहतात व तुम्ही कधीही PDF/प्रिंट स्वरूपात डाऊनलोड करू शकता.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-parchment-100/70 border border-parchment-300 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-royal-gold/10 text-royal-gold flex items-center justify-center font-bold">
              ३
            </div>
            <h3 className="font-heading font-bold text-base text-ink-dark">
              Gemini 3.5 AI Vision चा अमर्याद वापर
            </h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              लॉगिन केल्यानंतर तुम्हाला गुगलच्या प्रगत मल्टीमॉडल व्हिजन मॉडेलद्वारे ओळीनुसार सविस्तर भाषांतर उपलब्ध होते.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works (3 Steps) */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-royal-saffron uppercase tracking-wider">
            कार्यपद्धती (How It Works)
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink-dark">
            अवघ्या ३ सोप्या टप्प्यांत मोडीचे भाषांतर
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="bg-white p-6 rounded-3xl border border-parchment-300 text-center space-y-3 shadow-sm hover:shadow-md transition-all">
            <div className="w-14 h-14 rounded-2xl bg-royal-maroon/10 text-royal-maroon flex items-center justify-center mx-auto text-xl font-bold">
              <UserPlus className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-ink-dark">
              १. मोफत खाते तयार करा
            </h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              फक्त ३० सेकंदात तुमचे मोफत खाते सुरू करा किंवा १-क्लिक डेमो लॉगिन वापरा.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-parchment-300 text-center space-y-3 shadow-sm hover:shadow-md transition-all">
            <div className="w-14 h-14 rounded-2xl bg-royal-saffron/10 text-royal-saffron flex items-center justify-center mx-auto text-xl font-bold">
              <Scroll className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-ink-dark">
              २. कागदपत्र जोडा किंवा मजकूर टाईप करा
            </h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              मोबाईलमधून मोडी पत्राचा फोटो जोडा किंवा आमच्या मोडी आभासी कीबोर्डने टाईप करा.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-parchment-300 text-center space-y-3 shadow-sm hover:shadow-md transition-all">
            <div className="w-14 h-14 rounded-2xl bg-royal-gold/10 text-royal-gold flex items-center justify-center mx-auto text-xl font-bold">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-ink-dark">
              ३. सविस्तर मराठी अर्थ व ऑडिओ ऐका
            </h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              ओळीनुसार देवनागरी शुद्ध लिप्यंतर, संपूर्ण सोपा मराठी अर्थ आणि ध्वनी वाचन तत्काळ मिळवा.
            </p>
          </div>
        </div>
      </section>

      {/* Historical Manuscripts Archive Preview */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-royal-maroon flex items-center gap-1.5">
              <Scroll className="w-4 h-4" />
              ऐतिहासिक दस्तऐवज दालन (Historical Archives)
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink-dark mt-1">
              अस्सल ऐतिहासिक मोडी नमुने
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted mt-1">
              खालील दस्तऐवजांचे संपूर्ण भाषांतर वाचण्यासाठी लॉगिन करा
            </p>
          </div>

          <button
            onClick={onGoToLogin}
            className="text-xs font-bold text-royal-maroon hover:underline flex items-center gap-1"
          >
            लॉगिन करून सर्व नमुने उघडा
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HISTORICAL_SAMPLES.map((sample) => (
            <div
              key={sample.id}
              className="group bg-parchment-50 border border-parchment-300 rounded-3xl overflow-hidden shadow-parchment hover:shadow-parchment-lg transition-all flex flex-col justify-between"
            >
              <div className="relative h-48 overflow-hidden bg-parchment-200/60 p-2 flex items-center justify-center border-b border-parchment-300">
                <img
                  src={sample.sampleImageUrl}
                  alt={sample.title}
                  className="max-h-full w-auto object-contain rounded shadow-sm group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-royal-maroon/90 text-parchment-50 text-[10px] font-semibold flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  <span>लॉगिन आवश्यक</span>
                </div>
              </div>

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
                  <button
                    onClick={onGoToLogin}
                    className="w-full py-2.5 px-3 rounded-xl bg-royal-maroon hover:bg-royal-maroon/90 text-parchment-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>लॉगिन करून भाषांतर पहा</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white rounded-3xl border border-parchment-300 p-8 sm:p-10 shadow-sm space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-royal-maroon uppercase tracking-wider">
            वारंवार विचारले जाणारे प्रश्न (FAQ)
          </span>
          <h2 className="font-heading font-extrabold text-2xl text-ink-dark">
            काही शंका आहेत का?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-xs">
          <div className="p-4 rounded-2xl bg-parchment-100/60 border border-parchment-300 space-y-1.5">
            <h4 className="font-bold text-ink-dark text-sm">मोडी लिपी म्हणजे काय?</h4>
            <p className="text-ink-muted leading-relaxed">
              मोडी ही मराठी भाषेची १३व्या शतकापासून ते २०व्या शतकापर्यंत वापरली गेलेली अधिकृत शासकीय व दफ्तरी वळणदार लिपी आहे.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-parchment-100/60 border border-parchment-300 space-y-1.5">
            <h4 className="font-bold text-ink-dark text-sm">भाषांतर करण्यासाठी लॉगिन करणे का गरजेचे आहे?</h4>
            <p className="text-ink-muted leading-relaxed">
              तुम्ही अपलोड केलेले वैयक्तिक कागदपत्र आणि शोध इतिहास सुरक्षित डेटाबेसमध्ये जतन करण्यासाठी खाते असणे आवश्यक आहे.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-parchment-100/60 border border-parchment-300 space-y-1.5">
            <h4 className="font-bold text-ink-dark text-sm">ही प्रणाली ऑफलाइन चालते का?</h4>
            <p className="text-ink-muted leading-relaxed">
              होय! LipiSetu मधील स्थानिक डेटाबेस (IndexedDB) आणि मोडी शब्दकोश इंटरनेट नसतानाही तुमच्या ब्राउझरमध्ये पूर्ण कार्यक्षम राहतात.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-parchment-100/60 border border-parchment-300 space-y-1.5">
            <h4 className="font-bold text-ink-dark text-sm">ही सेवा वापरण्यासाठी शुल्क आहे का?</h4>
            <p className="text-ink-muted leading-relaxed">
              नाही! महाराष्ट्राचा ऐतिहासिक व सांस्कृतिक वारसा सर्वांपर्यंत पोहोचवण्यासाठी LipiSetu सर्वांसाठी विनामूल्य आहे.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="bg-gradient-to-r from-royal-maroon via-royal-vermilion to-royal-saffron rounded-3xl p-8 sm:p-12 text-center text-parchment-50 shadow-parchment-lg space-y-4">
        <h2 className="font-heading font-black text-2xl sm:text-4xl">
          तुमच्याकडे जुने मोडी कागदपत्र किंवा ७/१२ आहे का?
        </h2>
        <p className="text-xs sm:text-sm text-parchment-200 max-w-xl mx-auto leading-relaxed">
          आताच मोफत खाते तयार करा किंवा १-क्लिकने लॉगिन करून इतिहास स्वतः वाचा!
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <button
            onClick={onGoToRegister}
            className="px-8 py-3.5 bg-parchment-50 hover:bg-parchment-100 text-royal-maroon font-bold text-sm rounded-2xl shadow-lg transition-all"
          >
            आताच मोफत नोंदणी करा (Sign Up)
          </button>
          <button
            onClick={onGoToLogin}
            className="px-6 py-3.5 bg-black/20 hover:bg-black/30 text-white font-bold text-sm rounded-2xl border border-white/30 transition-all"
          >
            लॉगिन करा (Sign In)
          </button>
        </div>
      </section>
    </div>
  );
};

