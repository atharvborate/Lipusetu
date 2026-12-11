import React, { useState, useEffect } from 'react';
import { UserAccount, TranscriptionResult, HistoricalSample } from './types';
import { db, GUEST_USER } from './utils/db';
import { loadHistory, saveHistory, toggleFavorite, deleteFromHistory } from './utils/storage';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { LandingPage } from './components/LandingPage';
import { TranscribeWorkspace } from './components/TranscribeWorkspace';
import { ChatAssistant } from './components/ChatAssistant';
import { HistorySection } from './components/HistorySection';
import { LexiconSection } from './components/LexiconSection';
import { LoginPage } from './components/LoginPage';
import { AccountModal } from './components/AccountModal';
import { OfflineBanner } from './components/OfflineBanner';
import { Footer } from './components/Footer';
import { Lock, LogIn, UserPlus, Sparkles, ShieldCheck } from 'lucide-react';

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [user, setUser] = useState<UserAccount>(() => db.getActiveUser());
  const [history, setHistory] = useState<TranscriptionResult[]>(() => loadHistory());
  const [isAccountModalOpen, setIsAccountModalOpen] = useState<boolean>(false);
  const [selectedSampleForStudio, setSelectedSampleForStudio] = useState<HistoricalSample | null>(null);

  useEffect(() => {
    document.title = 'LipiSetu | Bridging the Past with the Present.';
    if (user.isLoggedIn) {
      db.getTranscriptions(user.id).then(items => {
        if (items && items.length > 0) {
          setHistory(items);
        }
      });
    }
  }, [user.id, user.isLoggedIn]);

  const handleSaveToHistory = async (result: TranscriptionResult) => {
    const withUser = { ...result, userId: user.id };
    await db.saveTranscription(withUser);

    setHistory(prev => {
      const updated = [withUser, ...prev.filter(i => i.id !== withUser.id)];
      saveHistory(updated);
      return updated;
    });
  };

  const handleToggleFavorite = (id: string) => {
    const updated = toggleFavorite(id);
    setHistory(updated);
  };

  const handleDeleteItem = (id: string) => {
    const updated = deleteFromHistory(id);
    setHistory(updated);
  };

  const handleUpdateUser = (updatedUser: UserAccount) => {
    setUser(updatedUser);
    db.setActiveUser(updatedUser);
  };

  const handleLoginSuccess = (loggedInUser: UserAccount) => {
    setUser(loggedInUser);
    setCurrentTab('transcribe');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    if (confirm('आपल्या खात्यातून लॉगआउट करायचे आहे का?')) {
      db.logout();
      setUser(GUEST_USER);
      db.setActiveUser(GUEST_USER);
      setCurrentTab('home');
    }
  };

  const handleImportHistory = (imported: TranscriptionResult[]) => {
    setHistory(imported);
    saveHistory(imported);
    imported.forEach(item => db.saveTranscription(item));
  };

  const handleSelectSampleFromHome = (sample: HistoricalSample) => {
    if (!user.isLoggedIn) {
      setCurrentTab('login');
      return;
    }
    setSelectedSampleForStudio(sample);
    setCurrentTab('transcribe');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reusable Auth Required Gate view for protected routes
  const renderAuthGate = (featureTitle: string, description: string) => (
    <div className="max-w-xl mx-auto py-12 px-4 animate-in zoom-in-95 duration-200">
      <div className="bg-white rounded-3xl p-8 border border-parchment-300 shadow-parchment-lg text-center space-y-5">
        <div className="w-16 h-16 rounded-3xl bg-royal-maroon/10 text-royal-maroon flex items-center justify-center mx-auto">
          <Lock className="w-8 h-8 text-royal-maroon" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-royal-saffron">
            प्रवेश निर्बंध (Login Required)
          </span>
          <h2 className="font-heading font-extrabold text-2xl text-ink-dark mt-1">
            {featureTitle} वापरण्यासाठी लॉगिन आवश्यक आहे
          </h2>
          <p className="text-xs text-ink-muted mt-2 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-ink-dark text-left space-y-2">
          <div className="font-bold flex items-center gap-1.5 text-royal-maroon">
            <ShieldCheck className="w-4 h-4" />
            खात्याचे फायदे:
          </div>
          <ul className="list-disc list-inside space-y-1 text-ink-muted">
            <li>तुमचा वैयक्तिक शोध इतिहास व दस्तऐवज डेटाबेसमध्ये कायमस्वरूपी सुरक्षित राहतात.</li>
            <li>Google Gemini 3.5 AI Vision द्वारे अमर्याद मोडी भाषांतर.</li>
            <li>कौटुंबिक कागदपत्रांचे PDF/प्रिंट डाऊनलोड.</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => setCurrentTab('login')}
            className="flex-1 py-3 px-4 rounded-2xl bg-royal-maroon hover:bg-royal-maroon/90 text-parchment-50 font-bold text-xs flex items-center justify-center gap-2 shadow"
          >
            <LogIn className="w-4 h-4" />
            <span>आताच लॉगिन / नोंदणी करा</span>
          </button>

          <button
            onClick={() => setCurrentTab('home')}
            className="py-3 px-5 rounded-2xl bg-parchment-200 hover:bg-parchment-300 text-ink-dark font-semibold text-xs"
          >
            मागे जा
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-parchment-100 selection:bg-royal-gold/25 selection:text-ink-dark">
      {/* Top Navigation */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        user={user}
        onOpenAccount={() => setIsAccountModalOpen(true)}
        onLogout={handleLogout}
        savedCount={history.length}
      />

      {/* Main Page Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Home Screen: LandingPage for visitors, HomePage for logged-in users */}
        {currentTab === 'home' && (
          user.isLoggedIn ? (
            <HomePage
              onSelectSampleForStudio={handleSelectSampleFromHome}
              onNavigateToStudio={() => {
                setCurrentTab('transcribe');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToChat={() => {
                setCurrentTab('chat');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : (
            <LandingPage
              onGoToLogin={() => setCurrentTab('login')}
              onGoToRegister={() => setCurrentTab('login')}
              onSelectSamplePreview={() => setCurrentTab('login')}
            />
          )
        )}

        {/* Protected Route: Transcribe Studio */}
        {currentTab === 'transcribe' && (
          user.isLoggedIn ? (
            <TranscribeWorkspace
              onSaveToHistory={handleSaveToHistory}
              initialSample={selectedSampleForStudio}
              user={user}
              onUpdateApiKey={(key) => {
                const updated = { ...user, geminiApiKey: key };
                handleUpdateUser(updated);
              }}
            />
          ) : (
            renderAuthGate(
              'मोडी भाषांतर केंद्र (Transcribe Studio)',
              'मोडी हस्तलिखितांचे अचूक मराठी भाषांतर करण्यासाठी व स्वतःचे फोटो अपलोड करण्यासाठी कृपया लॉगिन करा किंवा नवीन खाते तयार करा.'
            )
          )
        )}

        {/* Protected Route: AI Chat */}
        {currentTab === 'chat' && (
          user.isLoggedIn ? (
            <div className="max-w-4xl mx-auto">
              <ChatAssistant />
            </div>
          ) : (
            renderAuthGate(
              'संवाद सहाय्यक (LipiSetu AI Chat)',
              'मोडी लिपीत संवादात्मक चर्चा करण्यासाठी व प्रश्नांची उत्तरे मिळवण्यासाठी कृपया लॉगिन करा.'
            )
          )
        )}

        {/* Protected Route: History & Database */}
        {currentTab === 'history' && (
          user.isLoggedIn ? (
            <HistorySection
              history={history}
              onToggleFavorite={handleToggleFavorite}
              onDeleteItem={handleDeleteItem}
              onSelectForStudio={(item) => {
                setCurrentTab('transcribe');
              }}
              currentUser={user}
            />
          ) : (
            renderAuthGate(
              'इतिहास व शोध डेटाबेस (Search History)',
              'तुमचा शोध इतिहास व जतन केलेले दस्तऐवज पाहण्यासाठी कृपया आपल्या खात्यात लॉगिन करा.'
            )
          )
        )}

        {/* Public Route: Lexicon & Dictionary */}
        {currentTab === 'lexicon' && (
          <LexiconSection />
        )}

        {/* Authentication Route */}
        {currentTab === 'login' && (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onNavigateHome={() => setCurrentTab('home')}
            onNavigateStudio={() => setCurrentTab('transcribe')}
            onLogout={handleLogout}
            currentUser={user}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Account Profile & Storage Modal */}
      <AccountModal
        user={user}
        onUpdateUser={handleUpdateUser}
        isOpen={isAccountModalOpen}
        onClose={() => setIsAccountModalOpen(false)}
        history={history}
        onImportHistory={handleImportHistory}
      />

      {/* Real-time Offline Connectivity Toast */}
      <OfflineBanner />
    </div>
  );
};

export default App;
