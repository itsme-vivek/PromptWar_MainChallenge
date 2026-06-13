import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, MessageCircle, BookOpen, Heart,
  BarChart2, GraduationCap, User, Settings, Flame, X, Sparkles
} from 'lucide-react';
import { useAppStore, AppView } from '../store/useAppStore';

interface NavItem {
  id: AppView;
  label: string;
  icon: React.ReactNode;
  color: string;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, color: 'text-violet-400' },
  { id: 'checkin', label: 'Daily Check-in', icon: <Heart className="w-5 h-5" />, color: 'text-pink-400' },
  { id: 'journal', label: 'Journal', icon: <BookOpen className="w-5 h-5" />, color: 'text-blue-400' },
  { id: 'companion', label: 'AI Companion', icon: <MessageCircle className="w-5 h-5" />, color: 'text-emerald-400' },
  { id: 'coping', label: 'Coping Tools', icon: <Sparkles className="w-5 h-5" />, color: 'text-yellow-400' },
  { id: 'insights', label: 'Insights', icon: <BarChart2 className="w-5 h-5" />, color: 'text-cyan-400' },
  { id: 'exam-support', label: 'Exam Support', icon: <GraduationCap className="w-5 h-5" />, color: 'text-orange-400' },
  { id: 'profile', label: 'My Profile', icon: <User className="w-5 h-5" />, color: 'text-indigo-400' },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { currentView, setCurrentView, streakCount, examProfile } = useAppStore();

  const handleNav = (view: AppView) => {
    setCurrentView(view);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : '-100%' }}
        className="fixed left-0 top-0 bottom-0 w-72 bg-gradient-to-b from-indigo-950 via-purple-950 to-indigo-950 border-r border-white/10 z-50 flex flex-col lg:translate-x-0 lg:static lg:z-auto"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-400 to-indigo-400 rounded-2xl flex items-center justify-center shadow-lg">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-tight">MindPrep</div>
                <div className="text-violet-400 text-xs">Wellness Companion</div>
              </div>
            </div>
            <button onClick={onClose} className="lg:hidden text-violet-400 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Streak */}
          <div className="bg-white/10 rounded-2xl p-3 flex items-center gap-3">
            <div className="w-9 h-9 bg-orange-500/20 rounded-xl flex items-center justify-center">
              <Flame className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <div className="text-white font-bold text-sm">{streakCount} day streak</div>
              <div className="text-violet-400 text-xs">Keep it going! 🔥</div>
            </div>
          </div>

          {examProfile && (
            <div className="mt-3 bg-violet-500/20 rounded-xl px-3 py-2">
              <div className="text-violet-300 text-xs">Preparing for</div>
              <div className="text-white font-semibold text-sm">{examProfile.exams.join(', ')}</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left group ${
                currentView === item.id
                  ? 'bg-white/15 text-white shadow-lg'
                  : 'text-violet-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className={currentView === item.id ? item.color : 'text-violet-500 group-hover:' + item.color}>
                {item.icon}
              </span>
              <span className="font-medium text-sm">{item.label}</span>
              {currentView === item.id && (
                <motion.div layoutId="activeNav" className="ml-auto w-1.5 h-1.5 bg-violet-400 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => handleNav('settings')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-violet-400 hover:bg-white/10 hover:text-white transition-all"
          >
            <Settings className="w-5 h-5" />
            <span className="font-medium text-sm">Settings</span>
          </button>
          <div className="text-center text-violet-500 text-xs mt-3">
            Not a medical service · v1.0.0
          </div>
        </div>
      </motion.aside>
    </>
  );
};
