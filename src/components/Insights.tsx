import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { format, subDays } from 'date-fns';
import { BarChart2, TrendingUp, AlertCircle, Calendar, ChevronRight } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend
} from 'recharts';
import { useAppStore } from '../store/useAppStore';

const PERIODS = ['7 days', '14 days', '30 days'];

export const Insights: React.FC = () => {
  const { checkIns, journalEntries, copingSessions } = useAppStore();
  const [period, setPeriod] = useState('7 days');

  const days = parseInt(period);

  const periodData = Array.from({ length: days }, (_, i) => {
    const d = format(subDays(new Date(), days - 1 - i), 'yyyy-MM-dd');
    const c = checkIns.find(ci => ci.date === d);
    return {
      date: d,
      day: format(subDays(new Date(), days - 1 - i), days <= 7 ? 'EEE' : 'MMM d'),
      mood: c?.mood ?? null,
      stress: c?.stress ?? null,
      energy: c?.energy ?? null,
    };
  });

  const validCheckIns = periodData.filter(d => d.mood !== null);
  const avgMood = validCheckIns.length ? +(validCheckIns.reduce((s, d) => s + (d.mood || 0), 0) / validCheckIns.length).toFixed(1) : 0;
  const avgStress = validCheckIns.length ? +(validCheckIns.reduce((s, d) => s + (d.stress || 0), 0) / validCheckIns.length).toFixed(1) : 0;
  const avgEnergy = validCheckIns.length ? +(validCheckIns.reduce((s, d) => s + (d.energy || 0), 0) / validCheckIns.length).toFixed(1) : 0;

  // Emotion frequency
  const emotionCounts: Record<string, number> = {};
  journalEntries.forEach(e => e.emotions.forEach(em => { emotionCounts[em] = (emotionCounts[em] || 0) + 1; }));
  const topEmotions = Object.entries(emotionCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);

  // Trigger frequency
  const triggerCounts: Record<string, number> = {};
  journalEntries.forEach(e => e.triggers.forEach(t => { triggerCounts[t] = (triggerCounts[t] || 0) + 1; }));
  const topTriggers = Object.entries(triggerCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);

  // Mood pattern by day-of-week
  const dayOfWeekData: Record<string, { mood: number[]; label: string }> = {
    Mon: { mood: [], label: 'Mon' }, Tue: { mood: [], label: 'Tue' }, Wed: { mood: [], label: 'Wed' },
    Thu: { mood: [], label: 'Thu' }, Fri: { mood: [], label: 'Fri' }, Sat: { mood: [], label: 'Sat' }, Sun: { mood: [], label: 'Sun' },
  };
  checkIns.forEach(c => {
    const dow = format(new Date(c.date + 'T00:00:00'), 'EEE');
    if (dayOfWeekData[dow]) dayOfWeekData[dow].mood.push(c.mood);
  });
  const dayPattern = Object.entries(dayOfWeekData).map(([key, val]) => ({
    day: key, avg: val.mood.length ? +(val.mood.reduce((a, b) => a + b, 0) / val.mood.length).toFixed(1) : 0,
  }));

  // Tag frequency
  const tagCounts: Record<string, number> = {};
  checkIns.forEach(c => c.tags.forEach(t => { tagCounts[t] = (tagCounts[t] || 0) + 1; }));
  const topTags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);

  // AI Insights
  const insights = [];
  if (avgStress > 7) insights.push({ type: 'warning', text: `⚠️ Your average stress has been high (${avgStress}/10) over the last ${period}. Consider adding more daily coping breaks.` });
  if (avgMood < 5) insights.push({ type: 'warning', text: `💙 Mood has been lower than usual. This might be a good time to reach out to someone or try a mindfulness session.` });
  if (avgEnergy < 5) insights.push({ type: 'info', text: `😴 Energy levels seem low. Prioritize sleep and check your study-to-break ratio.` });
  if (triggerCounts['family pressure'] > 2) insights.push({ type: 'pattern', text: `👨‍👩‍👧 "Family pressure" appears frequently in your journals. This may benefit from a direct conversation or boundary-setting.` });
  if (triggerCounts['physics'] > 1) insights.push({ type: 'pattern', text: `🔬 Physics-related stress keeps coming up. Try breaking this subject into smaller daily goals.` });
  if (emotionCounts['self-doubt'] > 2) insights.push({ type: 'pattern', text: `🤔 Signs of self-doubt appear regularly. Gentle reminder: doubt doesn't mean inability — it often means you care deeply.` });
  if (avgMood > 7) insights.push({ type: 'positive', text: `✨ Your mood has been consistently good (avg ${avgMood}/10). You're managing the pressure well — keep it up!` });
  if (insights.length === 0) insights.push({ type: 'info', text: `📊 Keep checking in daily to unlock personalized insights about your stress patterns and emotional wellbeing.` });

  const insightColors: Record<string, string> = {
    warning: 'bg-rose-500/10 border-rose-500/30 text-rose-300',
    info: 'bg-blue-500/10 border-blue-500/30 text-blue-300',
    pattern: 'bg-violet-500/10 border-violet-500/30 text-violet-300',
    positive: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
  };

  const tooltipStyle = { background: '#1e1b4b', border: '1px solid #4c1d95', borderRadius: 12, color: '#e9d5ff', fontSize: 12 };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Insights</h1>
          <p className="text-violet-300 text-sm mt-1">Understanding your emotional patterns</p>
        </div>
        <div className="flex gap-2">
          {PERIODS.map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${period === p ? 'bg-violet-500 text-white' : 'bg-white/10 text-violet-300 hover:bg-white/20'}`}>
              {p}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Avg Mood', value: avgMood, icon: '😊', color: 'text-violet-400', bg: 'bg-violet-500/20', max: 10 },
          { label: 'Avg Stress', value: avgStress, icon: '😰', color: 'text-rose-400', bg: 'bg-rose-500/20', max: 10 },
          { label: 'Avg Energy', value: avgEnergy, icon: '⚡', color: 'text-amber-400', bg: 'bg-amber-500/20', max: 10 },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className={`${stat.bg} border border-white/10 rounded-2xl p-4`}>
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-violet-400 text-xs">{stat.label} · /{stat.max}</div>
            <div className="mt-2 bg-white/10 rounded-full h-1.5">
              <div className={`h-1.5 rounded-full ${stat.color.replace('text-', 'bg-')}`} style={{ width: `${(stat.value / 10) * 100}%` }} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI Insights */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-6">
        <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
          <BarChart2 className="w-4 h-4 text-cyan-400" /> AI Pattern Insights
        </h3>
        <div className="space-y-2">
          {insights.map((ins, i) => (
            <div key={i} className={`border rounded-xl p-3 text-sm ${insightColors[ins.type]}`}>
              {ins.text}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Mood Trend */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-violet-400" /> Mood & Stress Trend
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={periodData}>
              <defs>
                <linearGradient id="ig1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} /><stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="ig2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} /><stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#a78bfa', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 10]} tick={{ fill: '#a78bfa', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="mood" stroke="#8b5cf6" fill="url(#ig1)" strokeWidth={2} name="Mood" connectNulls />
              <Area type="monotone" dataKey="stress" stroke="#f43f5e" fill="url(#ig2)" strokeWidth={2} name="Stress" connectNulls />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Day of Week Pattern */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-cyan-400" /> Mood by Day of Week
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={dayPattern} barSize={20}>
              <XAxis dataKey="day" tick={{ fill: '#a78bfa', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 10]} tick={{ fill: '#a78bfa', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="avg" name="Avg Mood" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Emotions + Triggers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-4">🧠 Detected Emotions</h3>
          {topEmotions.length === 0 ? (
            <p className="text-violet-500 text-sm">Write journal entries to see emotion analysis</p>
          ) : (
            <div className="space-y-2">
              {topEmotions.map(([emotion, count]) => (
                <div key={emotion} className="flex items-center gap-3">
                  <div className="text-violet-300 text-sm capitalize w-24 flex-shrink-0">{emotion}</div>
                  <div className="flex-1 bg-white/10 rounded-full h-2">
                    <div className="bg-violet-500 h-2 rounded-full" style={{ width: `${(count / (topEmotions[0][1] || 1)) * 100}%` }} />
                  </div>
                  <div className="text-violet-400 text-xs w-8 text-right">{count}x</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400" /> Stress Triggers
          </h3>
          {topTriggers.length === 0 ? (
            <p className="text-violet-500 text-sm">Journal about your day to detect stress triggers</p>
          ) : (
            <div className="space-y-2">
              {topTriggers.map(([trigger, count]) => (
                <div key={trigger} className="flex items-center gap-3">
                  <div className="text-violet-300 text-sm capitalize w-28 flex-shrink-0">{trigger}</div>
                  <div className="flex-1 bg-white/10 rounded-full h-2">
                    <div className="bg-rose-500 h-2 rounded-full" style={{ width: `${(count / (topTriggers[0][1] || 1)) * 100}%` }} />
                  </div>
                  <div className="text-violet-400 text-xs w-8 text-right">{count}x</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tags */}
      {topTags.length > 0 && (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
          <h3 className="text-white font-semibold mb-4">🏷️ Common Check-in Tags</h3>
          <div className="flex flex-wrap gap-2">
            {topTags.map(([tag, count]) => (
              <div key={tag} className="bg-violet-500/20 border border-violet-500/30 rounded-xl px-3 py-1.5 flex items-center gap-2">
                <span className="text-violet-200 text-sm">{tag}</span>
                <span className="text-violet-400 text-xs font-semibold">{count}×</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cognitive Patterns */}
      <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/30 rounded-2xl p-5">
        <h3 className="text-white font-semibold mb-3">🔍 Cognitive Pattern Detection (Non-clinical)</h3>
        <p className="text-violet-400 text-xs mb-4">Based on your journal entries and check-ins, we gently notice these patterns. They're common among exam aspirants and don't define you.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Perfectionism', detected: emotionCounts['anxiety'] > 2 || checkIns.some(c => c.stress > 7), desc: 'High standards → pressure' },
            { label: 'Self-criticism', detected: (emotionCounts['guilt'] || 0) > 1 || (emotionCounts['self-doubt'] || 0) > 1, desc: 'Harsh inner voice' },
            { label: 'Catastrophizing', detected: checkIns.some(c => c.stress > 8), desc: 'Worst-case thinking' },
            { label: 'Imposter feelings', detected: (emotionCounts['self-doubt'] || 0) > 0, desc: 'Feeling not good enough' },
          ].map(p => (
            <div key={p.label} className={`rounded-xl p-3 border ${p.detected ? 'bg-amber-500/10 border-amber-500/30' : 'bg-white/5 border-white/10'}`}>
              <div className={`text-xs font-semibold mb-1 ${p.detected ? 'text-amber-300' : 'text-violet-400'}`}>
                {p.detected ? '⚡' : '○'} {p.label}
              </div>
              <div className="text-violet-500 text-xs">{p.desc}</div>
            </div>
          ))}
        </div>
        <button className="mt-4 text-indigo-400 text-sm flex items-center gap-1 hover:text-indigo-300 transition-colors">
          Learn coping strategies for these <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
