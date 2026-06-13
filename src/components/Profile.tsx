import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Target, Brain, Calendar, Edit3, ChevronRight, Star, BookOpen, Heart, TrendingUp } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { format, differenceInDays } from 'date-fns';

export const Profile: React.FC = () => {
  const { examProfile, wellbeingProfile, personalGoals, checkIns, journalEntries, copingSessions, streakCount, setCurrentView } = useAppStore();
  const [activeTab, setActiveTab] = useState<'profile' | 'progress' | 'plan'>('profile');

  const daysUntilExam = examProfile?.examDate
    ? differenceInDays(new Date(examProfile.examDate), new Date())
    : null;

  const avgMood = checkIns.length ? +(checkIns.slice(-30).reduce((s, c) => s + c.mood, 0) / Math.min(checkIns.length, 30)).toFixed(1) : 0;
  const avgStress = checkIns.length ? +(checkIns.slice(-30).reduce((s, c) => s + c.stress, 0) / Math.min(checkIns.length, 30)).toFixed(1) : 0;

  const emotionCounts: Record<string, number> = {};
  journalEntries.forEach(e => e.emotions.forEach(em => { emotionCounts[em] = (emotionCounts[em] || 0) + 1; }));
  const topEmotions = Object.entries(emotionCounts).sort((a, b) => b[1] - a[1]).slice(0, 3);

  const triggerCounts: Record<string, number> = {};
  journalEntries.forEach(e => e.triggers.forEach(t => { triggerCounts[t] = (triggerCounts[t] || 0) + 1; }));
  const topTriggers = Object.entries(triggerCounts).sort((a, b) => b[1] - a[1]).slice(0, 3);

  const positiveDays = checkIns.filter(c => c.mood >= 7).length;
  const TONE_LABELS: Record<string, string> = { gentle: '🤗 Gentle & Nurturing', neutral: '⚖️ Balanced & Neutral', 'pep-talk': '🔥 Energetic Pep-talk' };

  const weeklyPlan = [
    { day: 'Monday', tasks: ['Morning: 2-min check-in', 'Box breathing before physics', 'Evening: journal reflection'] },
    { day: 'Tuesday', tasks: ['Check-in after lunch', 'Body scan at 6 PM', 'Sleep wind-down at 10:30 PM'] },
    { day: 'Wednesday', tasks: ['Gratitude pause after mock', 'AI companion check-in', '5-4-3-2-1 grounding if anxious'] },
    { day: 'Thursday', tasks: ['Morning check-in', 'Focus sprint with mid-sprint check', 'Evening journal'] },
    { day: 'Friday', tasks: ['Pre-weekend reflection', 'Progressive muscle relaxation', 'Positive memories review'] },
    { day: 'Saturday', tasks: ['Light study + movement break', 'Long journal entry', 'AI companion conversation'] },
    { day: 'Sunday', tasks: ['Rest + recharge', 'Weekly insights review', 'Plan next week\'s priorities'] },
  ];

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-bold text-white">My Profile</h1>
        <p className="text-violet-300 text-sm mt-1">Your personalized wellbeing summary</p>
      </motion.div>

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-violet-500/20 to-indigo-500/20 border border-violet-500/30 rounded-3xl p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-violet-400 to-indigo-400 rounded-2xl flex items-center justify-center text-3xl">
              🎓
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">Exam Aspirant</h2>
              {examProfile && (
                <>
                  <p className="text-violet-300">{examProfile.exams.join(' · ')}</p>
                  <p className="text-violet-400 text-sm">{examProfile.prepStage} · Attempt #{examProfile.attemptNumber}</p>
                </>
              )}
            </div>
          </div>
          {daysUntilExam !== null && daysUntilExam > 0 && (
            <div className="text-center bg-white/10 rounded-2xl p-3">
              <div className="text-white font-bold text-2xl">{daysUntilExam}</div>
              <div className="text-violet-400 text-xs">days to go</div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Check-ins', value: checkIns.length, icon: '✅' },
            { label: 'Journal entries', value: journalEntries.length, icon: '📖' },
            { label: 'Day streak', value: streakCount, icon: '🔥' },
          ].map(s => (
            <div key={s.label} className="bg-white/10 rounded-xl p-3 text-center">
              <div className="text-xl mb-1">{s.icon}</div>
              <div className="text-white font-bold">{s.value}</div>
              <div className="text-violet-400 text-xs">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(['profile', 'progress', 'plan'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-violet-500 text-white' : 'bg-white/10 text-violet-300 hover:bg-white/20'}`}>
            {tab === 'profile' ? '👤 Profile' : tab === 'progress' ? '📈 Progress' : '📅 Weekly Plan'}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          {/* Tone Preference */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              <Heart className="w-4 h-4 text-pink-400" /> Your AI Companion Style
            </h3>
            <div className="bg-white/10 rounded-xl px-4 py-3">
              <span className="text-violet-200">{personalGoals ? TONE_LABELS[personalGoals.tonePreference] : '—'}</span>
            </div>
            <button onClick={() => setCurrentView('settings')} className="text-violet-400 text-xs mt-2 flex items-center gap-1 hover:text-violet-300">
              Change preference <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          {/* Wellbeing Goals */}
          {personalGoals?.wellbeingGoals && personalGoals.wellbeingGoals.length > 0 && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Target className="w-4 h-4 text-emerald-400" /> Your Wellbeing Goals
              </h3>
              <div className="flex flex-wrap gap-2">
                {personalGoals.wellbeingGoals.map(g => (
                  <span key={g} className="bg-emerald-500/20 text-emerald-300 text-xs px-3 py-1.5 rounded-xl border border-emerald-500/30">
                    ✓ {g}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Typical Stressors */}
          {topTriggers.length > 0 && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Brain className="w-4 h-4 text-amber-400" /> Top Stress Triggers (30 days)
              </h3>
              <div className="space-y-2">
                {topTriggers.map(([trigger, count]) => (
                  <div key={trigger} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full flex-shrink-0" />
                    <span className="text-violet-200 text-sm capitalize flex-1">{trigger}</span>
                    <span className="text-amber-400 text-xs">{count}× detected</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Wellbeing Habits */}
          {wellbeingProfile && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <User className="w-4 h-4 text-cyan-400" /> Study & Sleep Habits
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Sleep', value: `${wellbeingProfile.sleepHours}h`, emoji: '😴' },
                  { label: 'Study', value: `${wellbeingProfile.studyHoursPerDay}h`, emoji: '📚' },
                  { label: 'Initial Stress', value: `${wellbeingProfile.currentStressLevel}/10`, emoji: '😰' },
                ].map(h => (
                  <div key={h.label} className="bg-white/5 rounded-xl p-3 text-center">
                    <div className="text-xl mb-1">{h.emoji}</div>
                    <div className="text-white font-bold text-sm">{h.value}</div>
                    <div className="text-violet-500 text-xs">{h.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {activeTab === 'progress' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Avg Mood (30d)', value: `${avgMood}/10`, emoji: '😊', color: 'text-violet-400', bg: 'bg-violet-500/20' },
              { label: 'Avg Stress (30d)', value: `${avgStress}/10`, emoji: '😰', color: 'text-rose-400', bg: 'bg-rose-500/20' },
              { label: 'Good Mood Days', value: positiveDays, emoji: '🌟', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
              { label: 'Coping Sessions', value: copingSessions.length, emoji: '🧘', color: 'text-teal-400', bg: 'bg-teal-500/20' },
            ].map(s => (
              <div key={s.label} className={`${s.bg} border border-white/10 rounded-2xl p-4`}>
                <div className="text-2xl mb-1">{s.emoji}</div>
                <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-violet-400 text-xs">{s.label}</div>
              </div>
            ))}
          </div>

          {topEmotions.length > 0 && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" /> Most Frequent Emotions
              </h3>
              <div className="space-y-2">
                {topEmotions.map(([emotion, count]) => (
                  <div key={emotion} className="flex items-center gap-3">
                    <div className="text-violet-300 text-sm capitalize w-24 flex-shrink-0">{emotion}</div>
                    <div className="flex-1 bg-white/10 rounded-full h-2">
                      <div className="bg-violet-500 h-2 rounded-full transition-all" style={{ width: `${(count / (topEmotions[0][1] || 1)) * 100}%` }} />
                    </div>
                    <div className="text-violet-400 text-xs">{count}×</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" /> Milestone Wins
            </h3>
            <div className="space-y-2">
              {[
                { achieved: checkIns.length >= 7, label: '7-day check-in streak', emoji: '🔥' },
                { achieved: journalEntries.length >= 5, label: '5+ journal entries written', emoji: '📖' },
                { achieved: copingSessions.length >= 3, label: 'Tried 3+ coping exercises', emoji: '🧘' },
                { achieved: positiveDays >= 5, label: '5 good-mood days logged', emoji: '🌟' },
                { achieved: avgStress < 6, label: 'Average stress under 6/10', emoji: '😌' },
              ].map(m => (
                <div key={m.label} className={`flex items-center gap-3 p-3 rounded-xl ${m.achieved ? 'bg-emerald-500/10 border border-emerald-500/20' : 'opacity-40'}`}>
                  <span className="text-lg">{m.emoji}</span>
                  <span className={`text-sm ${m.achieved ? 'text-emerald-300' : 'text-violet-400'}`}>{m.label}</span>
                  {m.achieved && <span className="ml-auto text-emerald-400 text-xs">✓ Achieved</span>}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'plan' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-2xl p-4 mb-5">
            <p className="text-indigo-300 text-sm">
              📅 This is your AI-suggested wellbeing schedule. It adapts to your exam timeline and personal patterns. Follow what works, skip what doesn't.
            </p>
          </div>
          <div className="space-y-3">
            {weeklyPlan.map((day, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <h3 className="text-white font-semibold mb-2 text-sm">{day.day}</h3>
                <div className="space-y-1">
                  {day.tasks.map((task, j) => (
                    <div key={j} className="flex items-center gap-2 text-violet-300 text-xs">
                      <div className="w-1 h-1 bg-violet-500 rounded-full flex-shrink-0" />
                      {task}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};
