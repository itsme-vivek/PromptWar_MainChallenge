import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Zap, Brain, ChevronRight, CheckCircle, X } from 'lucide-react';
import { useAppStore, generateId } from '../store/useAppStore';
import { format } from 'date-fns';

const MOOD_EMOJIS = ['😭', '😢', '😟', '😕', '😐', '🙂', '😊', '😄', '🤩', '🥳'];
const TAGS = ['mock test', 'family pressure', 'procrastination', 'results', 'breakthrough', 'fatigue', 'study session', 'comparison', 'self-doubt', 'motivation', 'loneliness', 'overwhelmed'];

const INSTANT_SUPPORT_TYPES = [
  { type: 'overwhelmed', emoji: '😰', label: "I'm overwhelmed", color: 'from-red-500/20 to-rose-500/20', border: 'border-red-500/40' },
  { type: 'cant-focus', emoji: '😵', label: "Can't focus", color: 'from-orange-500/20 to-amber-500/20', border: 'border-orange-500/40' },
  { type: 'feeling-low', emoji: '😔', label: 'Feeling low', color: 'from-blue-500/20 to-indigo-500/20', border: 'border-blue-500/40' },
  { type: 'anxious', emoji: '😨', label: 'Feeling anxious', color: 'from-purple-500/20 to-violet-500/20', border: 'border-purple-500/40' },
  { type: 'exhausted', emoji: '😴', label: 'Exhausted', color: 'from-slate-500/20 to-gray-500/20', border: 'border-slate-500/40' },
  { type: 'angry', emoji: '😤', label: 'Frustrated/Angry', color: 'from-red-600/20 to-orange-600/20', border: 'border-red-600/40' },
];

const SUPPORT_RESPONSES: Record<string, { title: string; steps: string[]; tip: string }> = {
  overwhelmed: {
    title: "Let's slow things down together",
    steps: ["Take 3 slow, deep breaths — in for 4 counts, out for 6", "Close all tabs except one", "Write down just ONE task for the next 30 minutes", "That's enough. One task at a time."],
    tip: "You don't have to do everything. You just have to do the next right thing."
  },
  'cant-focus': {
    title: "Reset your focus — it's possible",
    steps: ["Step away for exactly 5 minutes", "Drink a full glass of water", "Do 10 jumping jacks or stretch", "Return and start with the easiest task first"],
    tip: "Focus is like a muscle — it gets tired and needs rest, not punishment."
  },
  'feeling-low': {
    title: "It's okay to feel this way",
    steps: ["You're not weak for feeling low — you're human", "Name one small thing that went okay today", "Text or call one person you trust right now", "Remember: this feeling is temporary, even when it doesn't feel like it"],
    tip: "Low days are part of every aspirant's journey. They don't predict your outcome."
  },
  anxious: {
    title: "Ground yourself right now",
    steps: ["Look around: name 5 things you can SEE", "Name 4 things you can TOUCH", "Name 3 things you can HEAR", "Name 2 things you can SMELL, 1 you can TASTE"],
    tip: "The 5-4-3-2-1 technique anchors you in the present, away from future worries."
  },
  exhausted: {
    title: "Your body is telling you something",
    steps: ["Stop studying for the next 20 minutes — this is not negotiable", "Close your eyes and lie down, even if you don't sleep", "Drink water and eat something light", "After rest, reassess — you'll be more effective"],
    tip: "Studying tired = studying inefficiently. Rest is preparation, not procrastination."
  },
  angry: {
    title: "Let's channel this energy",
    steps: ["It's valid to feel frustrated — don't suppress it", "Write it down uncensored for 2 minutes (no one reads this)", "Do 20 pushups, jumps, or any movement", "Identify what you CAN control in this situation"],
    tip: "Frustration often comes from caring deeply. Channel that energy forward."
  },
};

export const DailyCheckIn: React.FC = () => {
  const { addCheckIn, setCurrentView, setInstantSupportActive, instantSupportActive } = useAppStore();
  const [step, setStep] = useState(0);
  const [mood, setMood] = useState(5);
  const [stress, setStress] = useState(5);
  const [energy, setEnergy] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [instantType, setInstantType] = useState<string | null>(null);

  const toggleTag = (tag: string) => setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);

  const handleSubmit = () => {
    addCheckIn({
      id: generateId(),
      date: format(new Date(), 'yyyy-MM-dd'),
      mood, stress, energy,
      tags: selectedTags,
      note,
    });
    setSubmitted(true);
  };

  const SliderSection = ({ label, value, setValue, color, icon, low, high }: { label: string; value: number; setValue: (v: number) => void; color: string; icon: React.ReactNode; low: string; high: string }) => (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-violet-200 text-sm font-medium">{icon} {label}</div>
        <div className="flex items-center gap-2">
          <span className={`font-bold text-lg ${color}`}>{value}</span>
          <span className="text-violet-400 text-sm">/10</span>
        </div>
      </div>
      <input type="range" min={1} max={10} value={value} onChange={e => setValue(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer"
        style={{ background: `linear-gradient(to right, ${color === 'text-violet-400' ? '#8b5cf6' : color === 'text-rose-400' ? '#f43f5e' : '#f59e0b'} ${(value - 1) * 11.1}%, rgba(255,255,255,0.15) ${(value - 1) * 11.1}%)` }}
      />
      <div className="flex justify-between text-violet-500 text-xs mt-1"><span>{low}</span><span>{high}</span></div>
    </div>
  );

  if (instantSupportActive) {
    const response = instantType ? SUPPORT_RESPONSES[instantType] : null;
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-white">🆘 Instant Support</h1>
          <button onClick={() => { setInstantSupportActive(false); setInstantType(null); }} className="text-violet-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {!instantType ? (
            <motion.div key="select" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="text-violet-300 mb-6">What are you experiencing right now?</p>
              <div className="grid grid-cols-2 gap-3">
                {INSTANT_SUPPORT_TYPES.map(t => (
                  <button key={t.type} onClick={() => setInstantType(t.type)}
                    className={`bg-gradient-to-br ${t.color} border ${t.border} rounded-2xl p-5 text-left hover:scale-102 transition-all`}>
                    <div className="text-3xl mb-2">{t.emoji}</div>
                    <div className="text-white font-semibold text-sm">{t.label}</div>
                  </button>
                ))}
              </div>
              <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-2xl text-center">
                <p className="text-violet-300 text-sm">If you're in a crisis or feeling unsafe, please reach out immediately:</p>
                <div className="mt-3 space-y-1">
                  <p className="text-white font-semibold text-sm">iCall (India): <span className="text-violet-300">9152987821</span></p>
                  <p className="text-white font-semibold text-sm">Vandrevala Foundation: <span className="text-violet-300">1860-2662-345</span></p>
                </div>
              </div>
            </motion.div>
          ) : response ? (
            <motion.div key="response" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-4">
                <h2 className="text-white font-bold text-lg mb-4">{response.title}</h2>
                <div className="space-y-3 mb-6">
                  {response.steps.map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-violet-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</div>
                      <p className="text-violet-200 text-sm leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-violet-500/20 border border-violet-500/30 rounded-xl p-4">
                  <p className="text-violet-200 text-sm italic">💬 "{response.tip}"</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setInstantType(null)} className="flex-1 bg-white/10 text-violet-200 py-3 rounded-xl hover:bg-white/20 transition-all">
                  Back
                </button>
                <button onClick={() => { setInstantSupportActive(false); setInstantType(null); setCurrentView('companion'); }}
                  className="flex-1 bg-violet-500 hover:bg-violet-400 text-white py-3 rounded-xl font-semibold transition-all">
                  Talk to AI Companion
                </button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="p-6 max-w-lg mx-auto flex flex-col items-center justify-center min-h-[60vh]">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
          <div className="w-20 h-20 bg-emerald-500/20 border-2 border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Check-in Complete!</h2>
          <p className="text-violet-300 mb-2">You showed up for yourself today — that matters. 🌟</p>
          <p className="text-4xl my-4">{MOOD_EMOJIS[mood - 1]}</p>
          {mood < 5 && <p className="text-violet-300 text-sm mb-6">Tough day — remember, this too shall pass. Want to talk about it?</p>}
          {mood >= 7 && <p className="text-violet-300 text-sm mb-6">Glad you're doing well! Keep that energy going 💪</p>}
          {mood >= 5 && mood < 7 && <p className="text-violet-300 text-sm mb-6">A steady day. Consistency is progress in itself.</p>}
          <div className="flex gap-3">
            <button onClick={() => setCurrentView('journal')} className="flex-1 bg-blue-500/20 border border-blue-500/40 text-blue-300 py-3 rounded-xl font-medium hover:bg-blue-500/30 transition-all text-sm">
              Write in Journal
            </button>
            <button onClick={() => setCurrentView('dashboard')} className="flex-1 bg-violet-500 text-white py-3 rounded-xl font-semibold hover:bg-violet-400 transition-all text-sm">
              Back to Dashboard
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-lg mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-bold text-white">Daily Check-in</h1>
        <p className="text-violet-300 text-sm mt-1">Takes just 1–2 minutes. No judgment here.</p>
      </motion.div>

      {/* Instant help bar */}
      <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-3 mb-6 flex items-center justify-between">
        <span className="text-rose-300 text-sm">Need immediate support?</span>
        <button onClick={() => setInstantSupportActive(true)} className="text-rose-400 text-sm font-semibold hover:text-rose-300 flex items-center gap-1">
          Quick Help <Zap className="w-3.5 h-3.5" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="step0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
              <div className="text-center mb-6">
                <div className="text-6xl mb-3">{MOOD_EMOJIS[mood - 1]}</div>
                <h2 className="text-white font-bold text-lg">How are you feeling overall?</h2>
              </div>
              <SliderSection label="Mood" value={mood} setValue={setMood} color="text-violet-400" icon={<Heart className="w-4 h-4 text-violet-400" />} low="Very low" high="Excellent" />
              <SliderSection label="Stress Level" value={stress} setValue={setStress} color="text-rose-400" icon={<Brain className="w-4 h-4 text-rose-400" />} low="Calm" high="Very stressed" />
              <SliderSection label="Energy" value={energy} setValue={setEnergy} color="text-amber-400" icon={<Zap className="w-4 h-4 text-amber-400" />} low="Drained" high="Energized" />
            </div>
            <button onClick={() => setStep(1)} className="w-full bg-gradient-to-r from-violet-500 to-indigo-500 text-white py-3 rounded-xl font-semibold hover:from-violet-400 hover:to-indigo-400 transition-all flex items-center justify-center gap-2">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-4">
              <h2 className="text-white font-bold mb-2">What's on your mind today?</h2>
              <p className="text-violet-400 text-sm mb-4">Select all that apply</p>
              <div className="flex flex-wrap gap-2">
                {TAGS.map(tag => (
                  <button key={tag} onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-xl text-sm transition-all ${selectedTags.includes(tag) ? 'bg-violet-500 text-white' : 'bg-white/10 text-violet-300 hover:bg-white/20'}`}>
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6">
              <h3 className="text-violet-200 text-sm font-medium mb-2">Anything you'd like to note? (optional)</h3>
              <textarea value={note} onChange={e => setNote(e.target.value)} rows={3}
                placeholder="A short thought, feeling, or anything on your mind..."
                className="w-full bg-transparent text-white placeholder-violet-500 text-sm resize-none focus:outline-none" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(0)} className="px-6 py-3 bg-white/10 text-violet-200 rounded-xl hover:bg-white/20 transition-all">
                Back
              </button>
              <button onClick={handleSubmit} className="flex-1 bg-gradient-to-r from-violet-500 to-indigo-500 text-white py-3 rounded-xl font-semibold hover:from-violet-400 hover:to-indigo-400 transition-all flex items-center justify-center gap-2">
                Complete Check-in ✓
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
