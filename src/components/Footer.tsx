import React from 'react';
import { Landmark, Heart, ShieldCheck, Feather } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-parchment-300 bg-parchment-200/50 py-12 text-ink-muted text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-parchment-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-royal-maroon flex items-center justify-center text-parchment-50 font-serif font-bold text-lg shadow-sm">
              𑘦𑘻
            </div>
            <div>
              <div className="font-heading font-extrabold text-base text-royal-maroon">
                LipiSetu
              </div>
              <div className="text-[11px] font-body font-medium text-royal-vermilion">
                Bridging the Past with the Present.
              </div>
              <div className="text-[11px] font-marathi text-ink-muted">
                महाराष्ट्राचा समृद्ध ऐतिहासिक वारसा आणि मोडी हस्तलिखिते देवनागरी मराठीत
              </div>
            </div>
          </div>

          <div className="text-right text-xs">
            <div className="font-semibold text-ink-dark font-serif">
              ॥ प्रतिपच्चंद्रलेखेव वर्धिष्णुर्विश्ववंदिता ॥
            </div>
            <div className="text-[11px] text-ink-muted">
              शिवकालीन व पेशवेकालीन ऐतिहासिक कागदपत्रांचे डिजिटल संवर्धन
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-2">
            <span>विकसित: LipiSetu Cultural Informatics Team</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              १००% ऑफलाइन सुरक्षित डेटा
            </span>
          </div>

          <div className="flex items-center gap-1 text-ink-muted">
            <span>महाराष्ट्रातील इतिहास अभ्यासकांसाठी सप्रेम भेट</span>
            <Heart className="w-3 h-3 text-royal-maroon fill-royal-maroon" />
          </div>
        </div>
      </div>
    </footer>
  );
};

