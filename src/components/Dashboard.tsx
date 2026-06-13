import React from 'react';
import { motion } from 'framer-motion';
import { format, subDays } from 'date-fns';
import {
  Heart, TrendingUp, BookOpen, MessageCircle, Sparkles,
  GraduationCap, AlertCircle, Flame, BarChart2, ChevronRight,
  Zap, Moon, Sun
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useAppStore } from '../store/useAppStore';

const MOOD_EMOJIS = ['😭', '😢', '😟', '😕', '😐', '🙂', '😊', '😄', '🤩', '🥳'];

export const Dashboard: React.FC = () => {
  const { checkIns, journalEntries, streakCount, examProfile, setCurrentView, setInstantSupportActive } = useAppStore();

  const today = format(new Date(), 'yyyy-MM-dd');
  const todayCheckIn = checkIns.find(c => c.date === today);
  const lastCheckIn = checkIns[checkIns.length - 1];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const greetingEmoji = hour < 12 ? '☀️' : hour < 17 ? '🌤️' : '🌙';

  const chartData = Array.from({ length: 7 }, (_, i) => {
    const d = format(subDays(new Date(), 6 - i), 'yyyy-MM-dd');
    const c = checkIns.find(ci => ci.date === d);
    return { day: format(subDays(new Date(), 6 - i), 'EEE'), mood: c?.mood ?? null, stress: c?.stress ?? null, energy: c?.energy ?? null };
  });

  const avgMood = checkIns.length > 0 ? Math.round(checkIns.slice(-7).reduce((a, b) => a + b.mood, 0) / Math.min(checkIns.length, 7)) : 0;
  const avgStress = checkIns.length > 0 ? Math.round(checkIns.slice(-7).reduce((a, b) => a + b.stress, 0) / Math.min(checkIns.length, 7)) : 0;

  const recentEmotions = [...new Set(journalEntries.slice(-3).flatMap(j => j.emotions))].slice(0, 5);
  const topTriggers = [...new Set(journalEntries.flatMap(j => j.triggers))].slice(0, 3);

  const quickActions = [
    { icon: <Heart className="w-5 h-5" />, label: 'Check-in', color: 'from-pink-500 to-rose-500', view: 'checkin' as const },
    { icon: <BookOpen className="w-5 h-5" />, label: 'Journal', color: 'from-blue-500 to-indigo-500', view: 'journal' as const },
    { icon: <MessageCircle className="w-5 h-5" />, label: 'Talk to AI', color: 'from-emerald-500 to-teal-500', view: 'companion' as const },
    { icon: <Sparkles className="w-5 h-5" />, label: 'Coping', color: 'from-yellow-500 to-orange-500', view: 'coping' as const },
  ];

  const cards = [
    { icon: <Flame className="w-5 h-5" />, label: 'Day Streak', value: streakCount, sub: 'days consistent', color: 'text-orange-400', bg: 'bg-orange-500/20' },
    { icon: <TrendingUp className="w-5 h-5" />, label: 'Avg Mood', value: `${avgMood}/10`, sub: 'last 7 days', color: 'text-violet-400', bg: 'bg-violet-500/20' },
    { icon: <AlertCircle className="w-5 h-5" />, label: 'Avg Stress', value: `${avgStress}/10`, sub: 'last 7 days', color: 'text-pink-400', bg: 'bg-pink-500/20' },
    { icon: <BookOpen className="w-5 h-5" />, label: 'Entries', value: journalEntries.length, sub: 'journal entries', color: 'text-blue-400', bg: 'bg-blue-500/20' },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">{greetingEmoji} {greeting}!</h1>
            {examProfile && (
              <p className="text-violet-300 mt-1">
                Preparing for <span className="text-violet-200 font-medium">{examProfile.exams.join(' & ')}</span> · {examProfile.prepStage}
              </p>
            )}
          </div>
          <div className="text-right">
            <div className="text-violet-400 text-sm">{format(new Date(), 'EEEE')}</div>
            <div className="text-white font-semibold">{format(new Date(), 'MMM d, yyyy')}</div>
          </div>
        </div>
      </motion.div>

      {/* Instant Support Banner */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-rose-500/20 to-pink-500/20 border border-rose-500/30 rounded-2xl p-4 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-500/30 rounded-xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-rose-400" />
          </div>
          <div>
            <div className="text-white font-semibold text-sm">Feeling overwhelmed right now?</div>
            <div className="text-rose-300 text-xs">Get instant support — one tap away</div>
          </div>
        </div>
        <button onClick={() => setInstantSupportActive(true)} className="bg-rose-500 hover:bg-rose-400 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all">
          I need help
        </button>
      </motion.div>

      {/* Quick Actions */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mb-6">
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((a, i) => (
            <button key={i} onClick={() => setCurrentView(a.view)}
              className={`bg-gradient-to-br ${a.color} p-4 rounded-2xl text-white text-center hover:scale-105 transition-transform shadow-lg`}>
              <div className="flex justify-center mb-2">{a.icon}</div>
              <div className="text-xs font-semibold">{a.label}</div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Today's Check-in Status */}
      {!todayCheckIn ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-violet-500/20 to-indigo-500/20 border border-violet-500/30 rounded-2xl p-5 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white font-semibold">How are you today?</h3>
              <p className="text-violet-300 text-sm mt-1">Your daily check-in takes just 2 minutes</p>
            </div>
            <button onClick={() => setCurrentView('checkin')}
              className="flex items-center gap-2 bg-violet-500 hover:bg-violet-400 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all">
              Check In <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-2xl p-5 mb-6">
          <div className="flex items-center gap-4">
            <div className="text-4xl">{MOOD_EMOJIS[todayCheckIn.mood - 1]}</div>
            <div className="flex-1">
              <div className="text-white font-semibold">Today's check-in complete ✓</div>
              <div className="flex gap-4 mt-2">
                <span className="text-emerald-300 text-sm">Mood: {todayCheckIn.mood}/10</span>
                <span className="text-pink-300 text-sm">Stress: {todayCheckIn.stress}/10</span>
                <span className="text-yellow-300 text-sm">Energy: {todayCheckIn.energy}/10</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map((card, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.05 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <div className={`w-8 h-8 ${card.bg} rounded-xl flex items-center justify-center mb-3`}>
              <span className={card.color}>{card.icon}</span>
            </div>
            <div className="text-2xl font-bold text-white">{card.value}</div>
            <div className="text-violet-400 text-xs mt-0.5">{card.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts + Right Column */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Mood Chart */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">7-Day Mood & Stress</h3>
            <button onClick={() => setCurrentView('insights')} className="text-violet-400 text-sm flex items-center gap-1 hover:text-violet-300">
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="moodGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="stressGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#a78bfa', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 10]} tick={{ fill: '#a78bfa', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#1e1b4b', border: '1px solid #4c1d95', borderRadius: 12, color: '#e9d5ff' }} />
              <Area type="monotone" dataKey="mood" stroke="#8b5cf6" fill="url(#moodGrad)" strokeWidth={2} name="Mood" connectNulls />
              <Area type="monotone" dataKey="stress" stroke="#f43f5e" fill="url(#stressGrad)" strokeWidth={2} name="Stress" connectNulls />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2">
            <div className="flex items-center gap-2 text-xs text-violet-300"><span className="w-3 h-0.5 bg-violet-500 inline-block" /> Mood</div>
            <div className="flex items-center gap-2 text-xs text-rose-300"><span className="w-3 h-0.5 bg-rose-500 inline-block" /> Stress</div>
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="space-y-4">
          {/* AI Insight */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <BarChart2 className="w-4 h-4 text-cyan-400" />
              <span className="text-white text-sm font-semibold">AI Insight</span>
            </div>
            {lastCheckIn && (
              <p className="text-violet-300 text-xs leading-relaxed">
                {lastCheckIn.stress > 7
                  ? "⚠️ Your stress has been elevated. Consider a 5-minute breathing break before your next session."
                  : lastCheckIn.mood < 5
                  ? "💙 Tough day detected. Remember: bad days don't define your potential."
                  : "✨ You're doing well. Consistent check-ins show great self-awareness!"}
              </p>
            )}
          </div>

          {/* Recent Emotions */}
          {recentEmotions.length > 0 && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <div className="text-white text-sm font-semibold mb-3">Recent Emotions</div>
              <div className="flex flex-wrap gap-2">
                {recentEmotions.map(e => (
                  <span key={e} className="bg-indigo-500/20 text-indigo-300 text-xs px-2 py-1 rounded-lg capitalize">{e}</span>
                ))}
              </div>
            </div>
          )}

          {/* Top Triggers */}
          {topTriggers.length > 0 && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <div className="text-white text-sm font-semibold mb-3">Common Stressors</div>
              {topTriggers.map((t, i) => (
                <div key={i} className="flex items-center gap-2 mb-1.5">
                  <div className="w-1.5 h-1.5 bg-rose-400 rounded-full" />
                  <span className="text-violet-300 text-xs capitalize">{t}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Bottom Modules */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: <GraduationCap className="w-5 h-5" />, title: 'Exam Support', desc: 'Pre/post mock coaching, exam day plan', color: 'from-orange-500/20 to-amber-500/20', border: 'border-orange-500/30', view: 'exam-support' as const },
          { icon: <Moon className="w-5 h-5" />, title: 'Sleep Wind-down', desc: 'Calming routines for late-night study', color: 'from-indigo-500/20 to-blue-500/20', border: 'border-indigo-500/30', view: 'coping' as const },
          { icon: <Sun className="w-5 h-5" />, title: 'Weekly Plan', desc: 'AI-suggested wellbeing schedule', color: 'from-yellow-500/20 to-green-500/20', border: 'border-yellow-500/30', view: 'profile' as const },
        ].map((m, i) => (
          <motion.button key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.05 }}
            onClick={() => setCurrentView(m.view)}
            className={`bg-gradient-to-br ${m.color} border ${m.border} rounded-2xl p-4 text-left hover:scale-102 transition-all group`}>
            <div className="text-violet-300 mb-2">{m.icon}</div>
            <div className="text-white font-semibold text-sm">{m.title}</div>
            <div className="text-violet-400 text-xs mt-1">{m.desc}</div>
            <div className="mt-3 text-violet-400 text-xs flex items-center gap-1 group-hover:text-violet-300">
              Open <ChevronRight className="w-3 h-3" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
