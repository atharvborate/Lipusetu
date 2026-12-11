import React, { useState } from 'react';
import { UserAccount } from '../types';
import { db, DEMO_USER } from '../utils/db';
import {
  Lock,
  Mail,
  User,
  Shield,
  Eye,
  EyeOff,
  Building,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  HardDrive,
  Landmark,
  LogIn,
  UserPlus,
  LogOut,
  Calendar,
  Award,
  History,
  FileText,
  Key,
  Save
} from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (user: UserAccount) => void;
  onNavigateHome: () => void;
  onNavigateStudio?: () => void;
  onLogout?: () => void;
  currentUser?: UserAccount;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onNavigateHome,
  onNavigateStudio,
  onLogout,
  currentUser
}) => {
  const [isRegister, setIsRegister] = useState<boolean>(false);
  const [isSwitchingAccount, setIsSwitchingAccount] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [role, setRole] = useState<UserAccount['role']>('Scholar');
  const [institution, setInstitution] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // If user is already logged in and not explicitly requesting to switch accounts,
  // show their User Profile & Dashboard!
  if (currentUser?.isLoggedIn && !isSwitchingAccount) {
    return (
      <div className="max-w-4xl mx-auto py-10 px-4 animate-in fade-in duration-300 space-y-6">
        {/* Welcome Card */}
        <div className="bg-gradient-to-r from-royal-maroon via-royal-vermilion to-royal-saffron rounded-3xl p-8 text-parchment-50 shadow-parchment-lg flex flex-wrap items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute right-[-20px] top-[-20px] text-[180px] font-serif text-white/5 select-none pointer-events-none">
            𑘫𑘿𑘨𑘲
          </div>

          <div className="flex items-center gap-5 relative z-10">
            <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-3xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-3xl sm:text-4xl font-serif font-bold shadow-inner">
              𑘫𑘿𑘨𑘲
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl">
                  {currentUser.name}
                </h1>
                <span className="px-3 py-0.5 rounded-full bg-emerald-500/30 text-emerald-100 text-xs font-bold border border-emerald-400/30">
                  लॉगिन सक्रिय (Logged In)
                </span>
              </div>
              <p className="text-xs sm:text-sm text-parchment-200">
                {currentUser.email} • {currentUser.institution || 'स्वतंत्र अभ्यासक'}
              </p>
              <div className="pt-1">
                <span className="px-2.5 py-0.5 rounded-lg bg-white/20 text-white text-xs font-semibold">
                  भूमिका: {currentUser.role}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 relative z-10">
            <button
              onClick={onNavigateStudio || onNavigateHome}
              className="px-5 py-3 rounded-2xl bg-parchment-50 hover:bg-white text-royal-maroon font-bold text-xs sm:text-sm flex items-center gap-2 shadow transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>लिप्यंतर केंद्र उघडा</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Profile Info & Database Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-parchment-300 shadow-sm space-y-2 text-center">
            <div className="w-12 h-12 rounded-2xl bg-royal-maroon/10 text-royal-maroon flex items-center justify-center mx-auto">
              <FileText className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold font-serif text-ink-dark">
              {currentUser.savedCount || 0}
            </div>
            <div className="text-xs font-semibold text-ink-muted">
              जतन केलेली मोडी हस्तलिखिते
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-parchment-300 shadow-sm space-y-2 text-center">
            <div className="w-12 h-12 rounded-2xl bg-royal-saffron/10 text-royal-saffron flex items-center justify-center mx-auto">
              <HardDrive className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold font-serif text-royal-saffron">
              IndexedDB
            </div>
            <div className="text-xs font-semibold text-ink-muted">
              स्थानिक डेटाबेस सक्रिय व सुरक्षित
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-parchment-300 shadow-sm space-y-2 text-center">
            <div className="w-12 h-12 rounded-2xl bg-royal-gold/10 text-royal-gold flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold font-serif text-royal-gold">
              Gemini 3.5
            </div>
            <div className="text-xs font-semibold text-ink-muted">
              AI Vision OCR जोडलेले
            </div>
          </div>
        </div>

        {/* Account Details & Management Options */}
        <div className="bg-white rounded-3xl border border-parchment-300 p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-parchment-200">
            <div>
              <h3 className="font-heading font-extrabold text-lg text-ink-dark">
                खाते तपशील व व्यवस्थापन (Account Management)
              </h3>
              <p className="text-xs text-ink-muted mt-0.5">
                तुमच्या खात्याची माहिती व सेटिंग्ज
              </p>
            </div>

            <button
              onClick={onNavigateStudio || onNavigateHome}
              className="text-xs font-bold text-royal-maroon hover:underline flex items-center gap-1"
            >
              <span>मुख्य मंचावर जा</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-parchment-100/60 border border-parchment-300">
              <span className="text-ink-muted block text-[11px]">पूर्ण नाव:</span>
              <span className="font-bold text-sm text-ink-dark mt-0.5 block">{currentUser.name}</span>
            </div>

            <div className="p-4 rounded-2xl bg-parchment-100/60 border border-parchment-300">
              <span className="text-ink-muted block text-[11px]">नोंदणीकृत ईमेल:</span>
              <span className="font-bold text-sm text-ink-dark mt-0.5 block">{currentUser.email}</span>
            </div>

            <div className="p-4 rounded-2xl bg-parchment-100/60 border border-parchment-300">
              <span className="text-ink-muted block text-[11px]">अभ्यासक भूमिका:</span>
              <span className="font-bold text-sm text-ink-dark mt-0.5 block">{currentUser.role}</span>
            </div>

            <div className="p-4 rounded-2xl bg-parchment-100/60 border border-parchment-300">
              <span className="text-ink-muted block text-[11px]">संस्था / गाव:</span>
              <span className="font-bold text-sm text-ink-dark mt-0.5 block">{currentUser.institution || 'स्वतंत्र अभ्यासक'}</span>
            </div>
          </div>

          {/* Account Actions: Switch account or Logout */}
          <div className="pt-4 border-t border-parchment-200 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setIsSwitchingAccount(true)}
              className="px-4 py-2.5 rounded-xl bg-parchment-200 hover:bg-parchment-300 text-ink-dark text-xs font-semibold flex items-center gap-2 transition-colors border border-parchment-300"
            >
              <LogIn className="w-4 h-4 text-royal-maroon" />
              <span>दुसऱ्या खात्याने लॉगिन करा (Switch Account)</span>
            </button>

            {onLogout && (
              <button
                onClick={onLogout}
                className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold flex items-center gap-2 transition-colors border border-rose-200"
              >
                <LogOut className="w-4 h-4" />
                <span>या खात्यातून लॉगआउट करा (Sign Out)</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Otherwise, show Login / Sign Up Form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsLoading(true);

    try {
      if (isRegister) {
        if (!name.trim()) throw new Error('कृपया तुमचे पूर्ण नाव प्रविष्ट करा.');
        if (password.length < 4) throw new Error('पासवर्ड किमान ४ अक्षरांचा असावा.');

        const newUser = await db.registerUser({
          name,
          email,
          password,
          role,
          institution
        });

        setSuccessMsg('खाते यशस्वीरीत्या तयार झाले! डेटाबेसमध्ये जतन केले.');
        setIsSwitchingAccount(false);
        setTimeout(() => {
          onLoginSuccess(newUser);
        }, 800);
      } else {
        const loggedIn = await db.loginUser(email, password);
        setSuccessMsg('लॉगिन यशस्वी झाले! तुमचे स्वागत आहे.');
        setIsSwitchingAccount(false);
        setTimeout(() => {
          onLoginSuccess(loggedIn);
        }, 800);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'लॉगिन प्रक्रियेत त्रुटी आली.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const demo = await db.loginUser(DEMO_USER.email, 'demo');
      setSuccessMsg('डेमो खात्यासह लॉगिन यशस्वी झाले!');
      setIsSwitchingAccount(false);
      setTimeout(() => {
        onLoginSuccess(demo);
      }, 600);
    } catch (e: any) {
      onLoginSuccess(DEMO_USER);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-10 px-4 animate-in fade-in duration-300">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 bg-white rounded-3xl shadow-parchment-lg border border-parchment-300 overflow-hidden">
        {/* Left Visual Column */}
        <div className="md:col-span-5 bg-gradient-to-br from-royal-maroon via-royal-vermilion to-royal-saffron p-8 text-parchment-50 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute right-[-40px] bottom-[-40px] text-[180px] font-serif text-white/5 select-none pointer-events-none">
            𑘫𑘿𑘨𑘲
          </div>

          <div className="space-y-4 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-3xl font-serif font-bold shadow-inner">
              𑘦𑘻
            </div>

            <div>
              <h2 className="font-heading font-black text-2xl tracking-tight">
                LipiSetu
              </h2>
              <p className="text-xs font-medium text-royal-gold mt-0.5">
                Bridging the Past with the Present.
              </p>
              <p className="text-xs text-parchment-200 mt-1">
                सुरक्षित वापरकर्ता खाते व स्थानिक डेटाबेस प्रणाली
              </p>
            </div>

            <div className="space-y-3 pt-6 text-xs text-parchment-100">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-royal-gold shrink-0 mt-0.5" />
                <span>सर्व मोडी शोध इतिहास व लिप्यंतरे तुमच्या खात्यात कायमस्वरूपी सुरक्षित.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-royal-gold shrink-0 mt-0.5" />
                <span>IndexedDB स्थानिक डेटाबेसद्वारे इंटरनेट नसतानाही अखंड काम.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-royal-gold shrink-0 mt-0.5" />
                <span>Google Gemini 3.5 AI Vision द्वारे अचूक दस्तऐवज विश्लेषण.</span>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/20 text-[11px] text-parchment-200 relative z-10 flex items-center justify-between">
            <span>॥ प्रतिपच्चंद्रलेखेव वर्धिष्णुः ॥</span>
            <span className="flex items-center gap-1">
              <HardDrive className="w-3.5 h-3.5" />
              स्थानिक डेटाबेस
            </span>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6">
          <div>
            {/* Tab switch: Sign In vs Sign Up */}
            <div className="flex items-center justify-between pb-6 border-b border-parchment-200">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsRegister(false);
                    setErrorMsg(null);
                  }}
                  className={`text-sm font-bold pb-2 transition-all border-b-2 flex items-center gap-1.5 ${
                    !isRegister
                      ? 'border-royal-maroon text-royal-maroon'
                      : 'border-transparent text-ink-muted hover:text-ink-dark'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  लॉगिन (Sign In)
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsRegister(true);
                    setErrorMsg(null);
                  }}
                  className={`text-sm font-bold pb-2 transition-all border-b-2 flex items-center gap-1.5 ${
                    isRegister
                      ? 'border-royal-maroon text-royal-maroon'
                      : 'border-transparent text-ink-muted hover:text-ink-dark'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  नवीन खाते (Sign Up)
                </button>
              </div>

              {isSwitchingAccount ? (
                <button
                  onClick={() => setIsSwitchingAccount(false)}
                  className="text-xs text-ink-muted hover:text-royal-maroon font-semibold"
                >
                  रद्द करा →
                </button>
              ) : (
                <button
                  onClick={onNavigateHome}
                  className="text-xs text-ink-muted hover:text-royal-maroon font-semibold"
                >
                  मुख्यपृष्ठावर जा →
                </button>
              )}
            </div>

            {/* Error or Success alerts */}
            {errorMsg && (
              <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                <span className="font-bold">त्रुटी:</span>
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
              {isRegister && (
                <div>
                  <label className="block font-semibold text-ink-dark mb-1">पूर्ण नाव (Full Name)</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="उदा. आनंद कुलकर्णी / राजेश पाटील"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-parchment-300 focus:outline-none focus:ring-2 focus:ring-royal-maroon text-xs"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block font-semibold text-ink-dark mb-1">ईमेल पत्ता (Email Address)</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-parchment-300 focus:outline-none focus:ring-2 focus:ring-royal-maroon text-xs"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-ink-dark mb-1">पासवर्ड (Password)</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-parchment-300 focus:outline-none focus:ring-2 focus:ring-royal-maroon text-xs"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink-dark"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {isRegister && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block font-semibold text-ink-dark mb-1">भूमिका (Role)</label>
                    <select
                      value={role}
                      onChange={e => setRole(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl border border-parchment-300 bg-white focus:outline-none focus:ring-2 focus:ring-royal-maroon text-xs"
                    >
                      <option value="Scholar">इतिहास संशोधक (Scholar)</option>
                      <option value="Student">विद्यार्थी (Student)</option>
                      <option value="Archivist">अभिलेखागार तज्ज्ञ (Archivist)</option>
                      <option value="Enthusiast">इतिहास प्रेमी (Enthusiast)</option>
                      <option value="FarmerFamily">शेतकरी / कौटुंबिक ७/१२ (Farmer)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-ink-dark mb-1">संस्था किंवा गाव (Town/Org)</label>
                    <input
                      type="text"
                      value={institution}
                      onChange={e => setInstitution(e.target.value)}
                      placeholder="उदा. पुणे / सातारा"
                      className="w-full px-3 py-2 rounded-xl border border-parchment-300 focus:outline-none focus:ring-2 focus:ring-royal-maroon text-xs"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-ink-muted">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    className="rounded accent-royal-maroon"
                  />
                  <span>माझी नोंद ठेवा (Remember me)</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-royal-maroon hover:bg-royal-maroon/90 text-parchment-50 font-bold rounded-2xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all disabled:opacity-50"
              >
                {isLoading ? (
                  <span>प्रक्रिया सुरू आहे...</span>
                ) : (
                  <>
                    <span>{isRegister ? 'खाते तयार करा व जतन करा' : 'खात्यामध्ये प्रवेश करा'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Quick Demo Login Option */}
          <div className="pt-4 border-t border-parchment-200">
            <div className="text-center text-[11px] text-ink-muted mb-2">
              किंवा त्वरित चाचणीसाठी खालील बटनाचा वापर करा:
            </div>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2.5 px-4 rounded-xl bg-parchment-200 hover:bg-parchment-300 text-ink-dark font-semibold text-xs border border-parchment-300 flex items-center justify-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-royal-saffron" />
              <span>डेमो संशोधक खात्याने १-क्लिक लॉगिन करा (Demo Login)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
