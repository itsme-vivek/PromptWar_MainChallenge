import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Bell, Shield, Trash2, Lock, Download, RefreshCw, ChevronRight, Moon, Sun, Heart, AlertTriangle } from 'lucide-react';
import { useAppStore, TonePreference } from '../store/useAppStore';

export const Settings: React.FC = () => {
  const { personalGoals, setPersonalGoals, clearAllData, setCurrentView, setOnboardingComplete } = useAppStore();

  const [tone, setTone] = useState<TonePreference>(personalGoals?.tonePreference || 'gentle');
  const [quietStart, setQuietStart] = useState(personalGoals?.quietHoursStart || '22:00');
  const [quietEnd, setQuietEnd] = useState(personalGoals?.quietHoursEnd || '07:00');
  const [reminders, setReminders] = useState(true);
  const [journalReminders, setJournalReminders] = useState(true);
  const [breakReminders, setBreakReminders] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (personalGoals) {
      setPersonalGoals({ ...personalGoals, tonePreference: tone, quietHoursStart: quietStart, quietHoursEnd: quietEnd });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClearData = () => {
    clearAllData();
    setShowDeleteConfirm(false);
  };

  const handleReset = () => {
    setOnboardingComplete(false);
    setCurrentView('onboarding');
  };

  const Toggle = ({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) => (
    <div className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
      <span className="text-violet-200 text-sm">{label}</span>
      <button onClick={() => onChange(!value)}
        className={`w-11 h-6 rounded-full transition-all relative ${value ? 'bg-violet-500' : 'bg-white/20'}`}>
        <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all shadow-sm ${value ? 'left-5' : 'left-0.5'}`} />
      </button>
    </div>
  );

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-violet-300 text-sm mt-1">Customize your MindPrep experience</p>
      </motion.div>

      {/* AI Companion Tone */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <Heart className="w-4 h-4 text-pink-400" /> AI Companion Tone
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {([['gentle', '🤗', 'Warm & nurturing'], ['neutral', '⚖️', 'Balanced & factual'], ['pep-talk', '🔥', 'Energetic & bold']] as [TonePreference, string, string][]).map(([t, emoji, desc]) => (
            <button key={t} onClick={() => setTone(t)}
              className={`p-3 rounded-xl border transition-all text-center ${tone === t ? 'border-violet-400 bg-violet-500/30 text-white' : 'border-white/20 bg-white/5 text-violet-300 hover:bg-white/10'}`}>
              <div className="text-xl mb-1">{emoji}</div>
              <div className="text-xs font-semibold capitalize">{t}</div>
              <div className="text-xs opacity-70 mt-0.5">{desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Quiet Hours */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <Moon className="w-4 h-4 text-indigo-400" /> Quiet Hours (No Notifications)
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {([['Start', quietStart, setQuietStart], ['End', quietEnd, setQuietEnd]] as [string, string, (v: string) => void][]).map(([label, val, setter]) => (
            <div key={label}>
              <label className="text-violet-300 text-xs mb-1 block">{label}</label>
              <input type="time" value={val} onChange={e => setter(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-400 text-sm" />
            </div>
          ))}
        </div>
      </div>

      {/* Reminders */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <Bell className="w-4 h-4 text-yellow-400" /> Reminders
        </h3>
        <Toggle value={reminders} onChange={setReminders} label="Daily check-in reminders" />
        <Toggle value={journalReminders} onChange={setJournalReminders} label="Evening journal prompts" />
        <Toggle value={breakReminders} onChange={setBreakReminders} label="Study break nudges" />
      </div>

      {/* Privacy & Data */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <Shield className="w-4 h-4 text-emerald-400" /> Privacy & Data
        </h3>
        <div className="space-y-3">
          {[
            { icon: <Lock className="w-4 h-4" />, label: 'Set PIN/Biometric Lock', action: () => {}, disabled: true, badge: 'Coming soon' },
            { icon: <Download className="w-4 h-4" />, label: 'Export My Data', action: () => {}, disabled: true, badge: 'Coming soon' },
          ].map((item, i) => (
            <button key={i} onClick={item.action} disabled={item.disabled}
              className="w-full flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all text-left disabled:opacity-50">
              <span className="text-violet-400">{item.icon}</span>
              <span className="text-violet-200 text-sm flex-1">{item.label}</span>
              {item.badge && <span className="text-violet-500 text-xs bg-white/10 px-2 py-0.5 rounded-lg">{item.badge}</span>}
              <ChevronRight className="w-4 h-4 text-violet-600" />
            </button>
          ))}
        </div>
        <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
          <p className="text-emerald-300 text-xs leading-relaxed">
            🔒 All your journal entries and check-in data are stored locally in your browser. Nothing is sent to external servers.
          </p>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-rose-500/5 border border-rose-500/20 rounded-2xl p-5 mb-6">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400" /> Data Management
        </h3>
        <div className="space-y-3">
          <button onClick={handleReset} className="w-full flex items-center gap-3 p-3 bg-white/5 hover:bg-orange-500/10 rounded-xl transition-all text-left">
            <RefreshCw className="w-4 h-4 text-orange-400" />
            <span className="text-orange-200 text-sm">Reset & Redo Onboarding</span>
            <ChevronRight className="w-4 h-4 text-violet-600 ml-auto" />
          </button>
          <button onClick={() => setShowDeleteConfirm(true)} className="w-full flex items-center gap-3 p-3 bg-white/5 hover:bg-rose-500/10 rounded-xl transition-all text-left">
            <Trash2 className="w-4 h-4 text-rose-400" />
            <span className="text-rose-300 text-sm">Delete All My Data</span>
            <ChevronRight className="w-4 h-4 text-violet-600 ml-auto" />
          </button>
        </div>

        {showDeleteConfirm && (
          <div className="mt-4 bg-rose-500/10 border border-rose-500/30 rounded-xl p-4">
            <p className="text-rose-300 text-sm font-semibold mb-2">⚠️ Are you sure?</p>
            <p className="text-rose-400 text-xs mb-4">This will permanently delete all your journals, check-ins, and data. This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 bg-white/10 text-violet-200 py-2 rounded-xl text-sm hover:bg-white/20 transition-all">
                Cancel
              </button>
              <button onClick={handleClearData} className="flex-1 bg-rose-500 hover:bg-rose-400 text-white py-2 rounded-xl text-sm font-semibold transition-all">
                Yes, Delete All
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Disclaimer */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
        <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
          <Sun className="w-4 h-4 text-yellow-400" /> About MindPrep
        </h3>
        <div className="space-y-2 text-violet-400 text-xs leading-relaxed">
          <p>MindPrep is a <strong className="text-violet-300">wellness support tool</strong> for exam aspirants. It uses AI to offer emotional support, journaling prompts, and coping strategies.</p>
          <p>⚠️ <strong className="text-violet-300">MindPrep is NOT a medical service</strong> and does not replace professional mental health care. If you are experiencing a mental health crisis, please contact a qualified professional immediately.</p>
          <p>Emergency Helplines (India):</p>
          <p className="text-white">• iCall: 9152987821 · Vandrevala Foundation: 1860-2662-345</p>
          <p className="text-white">• NIMHANS: 080-46110007 · Snehi: 044-24640050</p>
        </div>
      </div>

      {/* Save Button */}
      <button onClick={handleSave}
        className={`w-full py-3 rounded-xl font-semibold text-white transition-all ${saved ? 'bg-emerald-500' : 'bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-400 hover:to-indigo-400'}`}>
        {saved ? '✓ Saved!' : 'Save Changes'}
      </button>
    </div>
  );
};
