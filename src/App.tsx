import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Bell, Zap, X } from 'lucide-react';
import { useAppStore, AppView } from './store/useAppStore';
import { Onboarding } from './components/Onboarding';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { DailyCheckIn } from './components/DailyCheckIn';
import { Journal } from './components/Journal';
import { AICompanion } from './components/AICompanion';
import { CopingTools } from './components/CopingTools';
import { Insights } from './components/Insights';
import { ExamSupport } from './components/ExamSupport';
import { Profile } from './components/Profile';
import { Settings } from './components/Settings';
import { CrisisSupport } from './components/CrisisSupport';

const CRISIS_KEYWORDS = ['kill myself', 'end my life', 'don\'t want to live', 'suicide', 'self-harm', 'hurt myself', 'no reason to live'];

const NOTIFICATIONS = [
  { id: 1, text: 'You haven\'t journaled in 2 days. How are you?', time: '2h ago', icon: '📖' },
  { id: 2, text: 'Your stress was high yesterday. Check-in when you can.', time: '5h ago', icon: '💙' },
  { id: 3, text: 'Streak reminder: Keep your check-in streak alive!', time: '1d ago', icon: '🔥' },
];

export default function App() {
  const { onboardingComplete, currentView, setCurrentView, setInstantSupportActive, chatMessages } = useAppStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [crisisModalOpen, setCrisisModalOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [welcomeBack, setWelcomeBack] = useState(false);

  // Detect crisis language in messages
  useEffect(() => {
    const lastMsg = chatMessages[chatMessages.length - 1];
    if (lastMsg?.role === 'user') {
      const lower = lastMsg.content.toLowerCase();
      if (CRISIS_KEYWORDS.some(k => lower.includes(k))) {
        setCrisisModalOpen(true);
      }
    }
  }, [chatMessages]);

  // Welcome back animation on load
  useEffect(() => {
    if (onboardingComplete) {
      setWelcomeBack(true);
      const t = setTimeout(() => setWelcomeBack(false), 3000);
      return () => clearTimeout(t);
    }
  }, [onboardingComplete]);

  if (!onboardingComplete) {
    return <Onboarding />;
  }

  const VIEW_TITLES: Record<string, string> = {
    dashboard: 'Dashboard',
    checkin: 'Daily Check-in',
    journal: 'Journal',
    companion: 'AI Companion',
    coping: 'Coping Tools',
    insights: 'Insights',
    'exam-support': 'Exam Support',
    profile: 'My Profile',
    settings: 'Settings',
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'checkin': return <DailyCheckIn />;
      case 'journal': return <Journal />;
      case 'companion': return <AICompanion />;
      case 'coping': return <CopingTools />;
      case 'insights': return <Insights />;
      case 'exam-support': return <ExamSupport />;
      case 'profile': return <Profile />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  const isCompanion = currentView === 'companion';

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-indigo-950 flex">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-col w-72 flex-shrink-0">
        <Sidebar isOpen={true} onClose={() => {}} />
      </div>

      {/* Mobile Sidebar */}
      <div className="lg:hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* Top Bar */}
        <header className="flex-shrink-0 bg-black/20 border-b border-white/10 backdrop-blur-sm sticky top-0 z-30">
          <div className="flex items-center gap-3 px-4 py-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-violet-400 hover:text-white transition-colors p-1"
            >
              <Menu className="w-5 h-5" />
            </button>

            <h1 className="text-white font-semibold flex-1 text-sm sm:text-base">
              {VIEW_TITLES[currentView] || 'MindPrep'}
            </h1>

            <div className="flex items-center gap-2">
              {/* SOS Button */}
              <button
                onClick={() => { setInstantSupportActive(true); setCurrentView('checkin'); }}
                className="flex items-center gap-1.5 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all"
                title="Instant Support — tap when overwhelmed"
              >
                <Zap className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">SOS</span>
              </button>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setNotifOpen(!notifOpen)}
                  className="relative text-violet-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-violet-400 rounded-full" />
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="absolute right-0 top-full mt-2 w-80 bg-indigo-950 border border-white/20 rounded-2xl shadow-2xl overflow-hidden z-50"
                      >
                        <div className="p-4 border-b border-white/10 flex items-center justify-between">
                          <h3 className="text-white font-semibold text-sm">Notifications</h3>
                          <button onClick={() => setNotifOpen(false)} className="text-violet-400 hover:text-white">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="divide-y divide-white/10">
                          {NOTIFICATIONS.map(n => (
                            <div key={n.id} className="p-4 flex items-start gap-3 hover:bg-white/5 transition-colors">
                              <span className="text-xl flex-shrink-0">{n.icon}</span>
                              <div className="flex-1">
                                <p className="text-violet-200 text-sm">{n.text}</p>
                                <p className="text-violet-500 text-xs mt-1">{n.time}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="p-3 border-t border-white/10">
                          <button
                            onClick={() => { setCurrentView('settings'); setNotifOpen(false); }}
                            className="text-violet-400 text-xs hover:text-violet-300 transition-colors"
                          >
                            Manage notification settings →
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        {/* Welcome Back Toast */}
        <AnimatePresence>
          {welcomeBack && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mx-4 mt-3 bg-emerald-500/20 border border-emerald-500/30 rounded-xl px-4 py-2.5 flex items-center gap-2 z-20"
            >
              <span className="text-emerald-400">👋</span>
              <span className="text-emerald-300 text-sm">Welcome back! Glad you're here today.</span>
              <button onClick={() => setWelcomeBack(false)} className="ml-auto text-emerald-500 hover:text-emerald-400">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Page Content */}
        <main className={`flex-1 overflow-y-auto ${isCompanion ? 'flex flex-col' : ''}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className={isCompanion ? 'flex flex-col h-full' : 'min-h-full'}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Nav (Mobile) */}
        <nav className="lg:hidden flex-shrink-0 bg-black/40 border-t border-white/10 backdrop-blur-sm">
          <div className="flex">
            {[
              { id: 'dashboard' as AppView, emoji: '🏠', label: 'Home' },
              { id: 'checkin' as AppView, emoji: '❤️', label: 'Check-in' },
              { id: 'journal' as AppView, emoji: '📖', label: 'Journal' },
              { id: 'companion' as AppView, emoji: '💬', label: 'AI' },
              { id: 'insights' as AppView, emoji: '📊', label: 'Insights' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex-1 flex flex-col items-center py-2 transition-all ${
                  currentView === item.id
                    ? 'text-violet-300'
                    : 'text-violet-600 hover:text-violet-400'
                }`}
              >
                <span className="text-lg leading-tight">{item.emoji}</span>
                <span className="text-xs mt-0.5 leading-tight">{item.label}</span>
                {currentView === item.id && (
                  <motion.div layoutId="bottomNav" className="w-1 h-1 bg-violet-400 rounded-full mt-0.5" />
                )}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Crisis Support Modal */}
      <AnimatePresence>
        {crisisModalOpen && (
          <CrisisSupport onClose={() => setCrisisModalOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
