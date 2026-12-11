import React from 'react';
import { UserAccount } from '../types';
import {
  Sparkles,
  User,
  History,
  MessageSquare,
  BookOpen,
  Image as ImageIcon,
  Wifi,
  WifiOff,
  Feather,
  LogIn,
  LogOut,
  Lock
} from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  user: UserAccount;
  onOpenAccount: () => void;
  onLogout: () => void;
  savedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  user,
  onOpenAccount,
  onLogout,
  savedCount
}) => {
  const isOnline = navigator.onLine;

  const navLinks = [
    { id: 'home', label: 'मुख्यपृष्ठ', sub: 'Home', icon: Feather, requiresAuth: false },
    { id: 'transcribe', label: 'लिप्यंतर केंद्र', sub: 'Studio', icon: ImageIcon, requiresAuth: true },
    { id: 'chat', label: 'संवाद सहाय्यक', sub: 'AI Chat', icon: MessageSquare, requiresAuth: true },
    { id: 'history', label: 'इतिहास व डेटाबेस', sub: 'History & DB', icon: History, badge: savedCount, requiresAuth: true },
    { id: 'lexicon', label: 'मोडी मुळाक्षरे', sub: 'Alphabet & Terms', icon: BookOpen, requiresAuth: false },
    { id: 'login', label: user.isLoggedIn ? 'माझे खाते' : 'लॉगिन / नोंदणी', sub: 'Account', icon: user.isLoggedIn ? User : LogIn, requiresAuth: false }
  ];

  const handleNavClick = (linkId: string, requiresAuth: boolean) => {
    if (requiresAuth && !user.isLoggedIn) {
      onSelectTab('login');
    } else {
      onSelectTab(linkId);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-parchment-100/90 backdrop-blur-md border-b border-parchment-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Branding */}
          <div
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-royal-maroon to-royal-saffron p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-parchment-50 rounded-[14px] flex items-center justify-center border border-royal-gold/40">
                <span className="text-2xl font-serif font-bold text-royal-maroon">
                  𑘦𑘻
                </span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-royal-gold flex items-center justify-center text-[9px] text-white font-bold">
                ✓
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-xl text-royal-maroon tracking-tight">
                  LipiSetu
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-royal-saffron/15 text-royal-vermilion border border-royal-saffron/30">
                  AI Studio
                </span>
              </div>
              <div className="text-[11px] font-body text-ink-muted tracking-tight">
                Bridging the Past with the Present.
              </div>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-parchment-200/60 p-1.5 rounded-2xl border border-parchment-300">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              const isLocked = item.requiresAuth && !user.isLoggedIn;

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id, item.requiresAuth)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                    isActive
                      ? 'bg-royal-maroon text-parchment-50 shadow-sm'
                      : 'text-ink-dark hover:text-royal-maroon hover:bg-parchment-300/70'
                  }`}
                  title={isLocked ? 'भाषांतर करण्यासाठी लॉगिन आवश्यक' : undefined}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  {isLocked && (
                    <Lock className="w-3 h-3 text-amber-600 opacity-80" />
                  )}
                  {item.badge !== undefined && item.badge > 0 && !isLocked && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                        isActive
                          ? 'bg-white text-royal-maroon font-bold'
                          : 'bg-royal-maroon/15 text-royal-maroon'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action: Offline status & User Profile Pill */}
          <div className="flex items-center gap-2.5">
            {/* Offline badge */}
            <div
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                isOnline
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}
              title={isOnline ? 'Online Synced' : 'Offline Ready'}
            >
              {isOnline ? <Wifi className="w-3 h-3 text-emerald-600" /> : <WifiOff className="w-3 h-3 text-amber-600" />}
              <span>{isOnline ? 'ऑनलाइन' : 'ऑफलाइन'}</span>
            </div>

            {/* User Account Pill */}
            {user.isLoggedIn ? (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={onOpenAccount}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-2xl bg-white hover:bg-parchment-200 border border-parchment-300 transition-all shadow-sm group"
                >
                  <div className="w-8 h-8 rounded-xl bg-royal-maroon/10 border border-royal-maroon/20 flex items-center justify-center text-royal-maroon font-serif font-bold text-sm group-hover:scale-105 transition-transform">
                    𑘫𑘿𑘨𑘲
                  </div>
                  <div className="text-left hidden sm:block">
                    <div className="text-xs font-bold text-ink-dark leading-tight line-clamp-1">
                      {user.name.split(' ')[0]}
                    </div>
                    <div className="text-[10px] text-ink-muted leading-tight">
                      {user.role}
                    </div>
                  </div>
                </button>

                <button
                  onClick={onLogout}
                  className="p-2 rounded-xl text-ink-muted hover:text-rose-700 hover:bg-rose-50 border border-parchment-300 bg-white transition-colors"
                  title="लॉगआउट करा (Logout)"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => onSelectTab('login')}
                className="px-4 py-2 rounded-xl bg-royal-maroon hover:bg-royal-maroon/90 text-parchment-50 font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
              >
                <LogIn className="w-4 h-4" />
                <span>लॉगिन करा</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="md:hidden flex items-center justify-around py-2 border-t border-parchment-200 overflow-x-auto text-xs">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            const isLocked = item.requiresAuth && !user.isLoggedIn;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id, item.requiresAuth)}
                className={`flex flex-col items-center py-1 px-2 rounded-xl font-medium transition-colors ${
                  isActive ? 'text-royal-maroon font-bold' : 'text-ink-muted'
                }`}
              >
                <div className="relative">
                  <Icon className="w-4 h-4" />
                  {isLocked && <Lock className="w-2.5 h-2.5 text-amber-600 absolute -top-1 -right-2" />}
                </div>
                <span className="text-[10px] mt-0.5">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
