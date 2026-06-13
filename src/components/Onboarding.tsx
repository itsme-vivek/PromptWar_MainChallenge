import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, BookOpen, Target, Heart, Moon, CheckCircle } from 'lucide-react';
import { useAppStore, ExamType, PrepStage, TonePreference } from '../store/useAppStore';
import { format } from 'date-fns';

const EXAMS: ExamType[] = ['NEET', 'JEE', 'CUET', 'CAT', 'GATE', 'UPSC', 'Other'];
const PREP_STAGES: PrepStage[] = ['Just Started', 'Early Prep', 'Mid Prep', 'Final Sprint', 'Revision'];
const WORRY_TAGS = ['Time management', 'Weak subjects', 'Mock scores', 'Family pressure', 'Peer comparison', 'Memory', 'Anxiety', 'Burnout'];
const SUPPORT_TAGS = ['Family', 'Friends', 'Mentor/Tutor', 'Study group', 'Online communities', 'Alone mostly'];
const WELLBEING_GOALS = ['Reduce pre-exam panic', 'Better sleep routine', 'Stop comparing with peers', 'Manage procrastination', 'Boost consistency', 'Handle bad scores better'];

export const Onboarding: React.FC = () => {
  const { currentOnboardingStep, setCurrentOnboardingStep, setExamProfile, setWellbeingProfile, setPersonalGoals, setOnboardingComplete, setCurrentView } = useAppStore();

  const [selectedExams, setSelectedExams] = useState<ExamType[]>([]);
  const [examDate, setExamDate] = useState('');
  const [prepStage, setPrepStage] = useState<PrepStage | ''>('');
  const [targetScore, setTargetScore] = useState('');
  const [attemptNumber, setAttemptNumber] = useState('1');

  const [sleepHours, setSleepHours] = useState(6);
  const [stressLevel, setStressLevel] = useState(5);
  const [studyHours, setStudyHours] = useState(6);
  const [selectedWorries, setSelectedWorries] = useState<string[]>([]);
  const [selectedSupport, setSelectedSupport] = useState<string[]>([]);

  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [tone, setTone] = useState<TonePreference>('gentle');
  const [quietStart, setQuietStart] = useState('22:00');
  const [quietEnd, setQuietEnd] = useState('07:00');

  const totalSteps = 4;

  const toggleItem = (arr: string[], setArr: (v: string[]) => void, item: string) => {
    setArr(arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item]);
  };

  const handleNext = () => {
    if (currentOnboardingStep === 1) {
      if (selectedExams.length === 0 || !examDate || !prepStage) return;
      setExamProfile({ exams: selectedExams, examDate, prepStage: prepStage as PrepStage, targetScore, attemptNumber });
    } else if (currentOnboardingStep === 2) {
      setWellbeingProfile({ sleepHours, currentStressLevel: stressLevel, studyHoursPerDay: studyHours, typicalWorries: selectedWorries, supportSystem: selectedSupport });
    } else if (currentOnboardingStep === 3) {
      setPersonalGoals({ wellbeingGoals: selectedGoals, tonePreference: tone, quietHoursStart: quietStart, quietHoursEnd: quietEnd });
    }
    if (currentOnboardingStep < totalSteps) {
      setCurrentOnboardingStep(currentOnboardingStep + 1);
    }
    if (currentOnboardingStep === totalSteps - 1) {
      setOnboardingComplete(true);
      setCurrentView('dashboard');
    }
  };

  const handleBack = () => {
    if (currentOnboardingStep > 0) setCurrentOnboardingStep(currentOnboardingStep - 1);
  };

  const steps = ['Welcome', 'Exam Profile', 'Wellbeing Survey', 'Goals & Preferences'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {currentOnboardingStep === 0 && (
            <motion.div key="welcome" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} className="text-center">
              <div className="mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-violet-400 to-indigo-400 rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-xl">
                  <Heart className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-4xl font-bold text-white mb-3">Welcome to MindPrep</h1>
                <p className="text-xl text-violet-200 mb-2">Your Exam Wellness Companion</p>
                <p className="text-violet-300 max-w-md mx-auto leading-relaxed">
                  You don't have to navigate exam pressure alone. MindPrep is here to support your mental wellbeing through every stage of preparation.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                {[
                  { icon: '🧠', title: 'Understand Yourself', desc: 'Track mood, stress & burnout' },
                  { icon: '💬', title: 'AI Companion', desc: '24/7 empathetic support' },
                  { icon: '🌿', title: 'Coping Tools', desc: 'Mindfulness & strategies' },
                ].map(f => (
                  <div key={f.title} className="bg-white/10 backdrop-blur rounded-2xl p-5">
                    <div className="text-3xl mb-2">{f.icon}</div>
                    <div className="text-white font-semibold text-sm">{f.title}</div>
                    <div className="text-violet-300 text-xs mt-1">{f.desc}</div>
                  </div>
                ))}
              </div>
              <div className="bg-white/10 border border-white/20 rounded-2xl p-4 mb-8 text-left">
                <p className="text-violet-200 text-sm">
                  <span className="text-yellow-300 font-semibold">📋 A note:</span> MindPrep is a wellness support tool, not a medical service. It does not replace professional mental health care. Your data is private and belongs to you.
                </p>
              </div>
              <button onClick={handleNext} className="bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-400 hover:to-indigo-400 text-white font-semibold px-8 py-4 rounded-2xl flex items-center gap-2 mx-auto transition-all transform hover:scale-105 shadow-lg">
                Get Started <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {currentOnboardingStep === 1 && (
            <motion.div key="exam" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-violet-500 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Exam Profile</h2>
                    <p className="text-violet-300 text-sm">Tell us about your exam journey</p>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-violet-200 text-sm font-medium mb-3 block">Which exam(s) are you preparing for?</label>
                  <div className="flex flex-wrap gap-2">
                    {EXAMS.map(exam => (
                      <button key={exam} onClick={() => toggleItem(selectedExams as string[], (v) => setSelectedExams(v as ExamType[]), exam)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedExams.includes(exam) ? 'bg-violet-500 text-white' : 'bg-white/10 text-violet-200 hover:bg-white/20'}`}>
                        {exam}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="text-violet-200 text-sm font-medium mb-2 block">Exam Date</label>
                    <input type="date" value={examDate} onChange={e => setExamDate(e.target.value)} min={format(new Date(), 'yyyy-MM-dd')}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-violet-400 focus:outline-none focus:border-violet-400 text-sm" />
                  </div>
                  <div>
                    <label className="text-violet-200 text-sm font-medium mb-2 block">Attempt Number</label>
                    <select value={attemptNumber} onChange={e => setAttemptNumber(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-400 text-sm">
                      {['1', '2', '3', '4+'].map(n => <option key={n} value={n} className="bg-indigo-900">{n === '4+' ? '4th or more' : `${n}${n === '1' ? 'st' : n === '2' ? 'nd' : 'rd'} attempt`}</option>)}
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-violet-200 text-sm font-medium mb-3 block">Stage of Preparation</label>
                  <div className="flex flex-wrap gap-2">
                    {PREP_STAGES.map(stage => (
                      <button key={stage} onClick={() => setPrepStage(stage)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${prepStage === stage ? 'bg-violet-500 text-white' : 'bg-white/10 text-violet-200 hover:bg-white/20'}`}>
                        {stage}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="text-violet-200 text-sm font-medium mb-2 block">Target Score / Rank (optional)</label>
                  <input type="text" value={targetScore} onChange={e => setTargetScore(e.target.value)} placeholder="e.g., AIR 500, 650+ marks"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-violet-400 focus:outline-none focus:border-violet-400 text-sm" />
                </div>

                <div className="flex gap-3">
                  <button onClick={handleBack} className="flex items-center gap-2 px-6 py-3 bg-white/10 text-violet-200 rounded-xl hover:bg-white/20 transition-all">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                  <button onClick={handleNext} disabled={selectedExams.length === 0 || !examDate || !prepStage}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-indigo-500 text-white rounded-xl hover:from-violet-400 hover:to-indigo-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed font-semibold">
                    Continue <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {currentOnboardingStep === 2 && (
            <motion.div key="wellbeing" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-pink-500 rounded-xl flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Wellbeing Survey</h2>
                    <p className="text-violet-300 text-sm">Help us understand your current state</p>
                  </div>
                </div>

                {[
                  { label: 'Average sleep per night', value: sleepHours, set: setSleepHours, min: 3, max: 10, unit: 'hours', emoji: '😴' },
                  { label: 'Current stress level', value: stressLevel, set: setStressLevel, min: 1, max: 10, unit: '/10', emoji: '😰' },
                  { label: 'Daily study hours', value: studyHours, set: setStudyHours, min: 1, max: 16, unit: 'hours', emoji: '📚' },
                ].map(slider => (
                  <div key={slider.label} className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-violet-200 text-sm font-medium">{slider.emoji} {slider.label}</label>
                      <span className="text-white font-bold text-sm">{slider.value} {slider.unit}</span>
                    </div>
                    <input type="range" min={slider.min} max={slider.max} value={slider.value} onChange={e => slider.set(Number(e.target.value))}
                      className="w-full accent-violet-500" />
                    <div className="flex justify-between text-violet-400 text-xs mt-1">
                      <span>{slider.min}</span><span>{slider.max}</span>
                    </div>
                  </div>
                ))}

                <div className="mb-6">
                  <label className="text-violet-200 text-sm font-medium mb-3 block">😟 What typically worries you?</label>
                  <div className="flex flex-wrap gap-2">
                    {WORRY_TAGS.map(tag => (
                      <button key={tag} onClick={() => toggleItem(selectedWorries, setSelectedWorries, tag)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${selectedWorries.includes(tag) ? 'bg-pink-500 text-white' : 'bg-white/10 text-violet-200 hover:bg-white/20'}`}>
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="text-violet-200 text-sm font-medium mb-3 block">🤝 Your support system</label>
                  <div className="flex flex-wrap gap-2">
                    {SUPPORT_TAGS.map(tag => (
                      <button key={tag} onClick={() => toggleItem(selectedSupport, setSelectedSupport, tag)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${selectedSupport.includes(tag) ? 'bg-emerald-500 text-white' : 'bg-white/10 text-violet-200 hover:bg-white/20'}`}>
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={handleBack} className="flex items-center gap-2 px-6 py-3 bg-white/10 text-violet-200 rounded-xl hover:bg-white/20 transition-all">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                  <button onClick={handleNext} className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-indigo-500 text-white rounded-xl hover:from-violet-400 hover:to-indigo-400 transition-all font-semibold">
                    Continue <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {currentOnboardingStep === 3 && (
            <motion.div key="goals" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Goals & Preferences</h2>
                    <p className="text-violet-300 text-sm">Customize your experience</p>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-violet-200 text-sm font-medium mb-3 block">🎯 Wellbeing goals (select all that apply)</label>
                  <div className="flex flex-wrap gap-2">
                    {WELLBEING_GOALS.map(goal => (
                      <button key={goal} onClick={() => toggleItem(selectedGoals, setSelectedGoals, goal)}
                        className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${selectedGoals.includes(goal) ? 'bg-emerald-500 text-white' : 'bg-white/10 text-violet-200 hover:bg-white/20'}`}>
                        {selectedGoals.includes(goal) && <CheckCircle className="w-3 h-3 inline mr-1" />}{goal}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-violet-200 text-sm font-medium mb-3 block">💬 Preferred AI tone</label>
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

                <div className="mb-8">
                  <label className="text-violet-200 text-sm font-medium mb-3 flex items-center gap-2">
                    <Moon className="w-4 h-4" /> Quiet hours (no notifications)
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    {[['Start', quietStart, setQuietStart], ['End', quietEnd, setQuietEnd]].map(([label, val, setter]) => (
                      <div key={label as string}>
                        <label className="text-violet-300 text-xs mb-1 block">{label as string}</label>
                        <input type="time" value={val as string} onChange={e => (setter as (v: string) => void)(e.target.value)}
                          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-400 text-sm" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={handleBack} className="flex items-center gap-2 px-6 py-3 bg-white/10 text-violet-200 rounded-xl hover:bg-white/20 transition-all">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                  <button onClick={handleNext}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-400 hover:to-teal-400 transition-all font-semibold text-sm">
                    🚀 Launch My MindPrep Journey
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress */}
        {currentOnboardingStep > 0 && (
          <div className="flex justify-center gap-2 mt-6">
            {steps.slice(1).map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${i + 1 <= currentOnboardingStep ? 'w-8 bg-violet-400' : 'w-4 bg-white/20'}`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
