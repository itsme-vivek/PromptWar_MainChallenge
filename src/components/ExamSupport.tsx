import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, ChevronRight, ChevronDown, Target, Clock, Sun, Moon, Zap, BookOpen, Heart, Trophy } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const MODULES = [
  {
    id: 'pre-mock', icon: <Target className="w-5 h-5" />, color: 'from-violet-500/20 to-indigo-500/20', border: 'border-violet-500/30',
    title: 'Pre-Mock Coach', subtitle: 'Prepare your mind before the test',
    sections: [
      {
        heading: '🧘 Mindset Setup (Night Before)',
        items: [
          'Review your weak areas briefly — don\'t try to learn anything new',
          'Write down your goal for tomorrow\'s mock: "I want to manage time in Section B better"',
          'Do the 4-7-8 breathing exercise once before sleep',
          'Sleep at your regular time. No all-nighters.',
        ],
      },
      {
        heading: '☀️ Morning of the Mock',
        items: [
          'Eat a light, familiar breakfast — no experiments',
          'Review your goal note from last night',
          '5 minutes of box breathing before you begin',
          'Remind yourself: "This is practice. Scores show me where to grow."',
        ],
      },
      {
        heading: '📝 During the Mock',
        items: [
          'If stuck on a question, move on — come back later',
          'Check the clock at halfway: adjust pace if needed',
          'If anxiety spikes: 3 slow breaths, re-read the question',
          'Your first instinct is often correct — don\'t over-edit',
        ],
      },
    ],
  },
  {
    id: 'post-mock', icon: <Trophy className="w-5 h-5" />, color: 'from-amber-500/20 to-orange-500/20', border: 'border-amber-500/30',
    title: 'Post-Mock Coach', subtitle: 'Debrief without destroying your morale',
    sections: [
      {
        heading: '✅ Right After the Mock',
        items: [
          'Take 10–15 minutes away from results — walk, stretch, breathe',
          'Write: "What went well?" before looking at scores',
          'Your score reflects your current preparation, not your potential',
          'Separate self-worth from score: "I am not my percentile"',
        ],
      },
      {
        heading: '📊 Analyzing the Score',
        items: [
          'Look for patterns: Which topics? Careless errors or knowledge gaps?',
          'Make a "3 things to fix" list — keep it small and actionable',
          'Compare with your LAST mock, not toppers\' scores',
          'Celebrate improvement, even 2 marks — progress is progress',
        ],
      },
      {
        heading: '💙 When the Score Hurts',
        items: [
          'It\'s okay to feel disappointed — give yourself 30 minutes to feel it',
          'After 30 minutes: write in your journal what you\'re feeling',
          'Talk to your AI companion or someone you trust',
          'Remember: every topper had devastating mock results. Every single one.',
        ],
      },
    ],
  },
  {
    id: 'exam-day', icon: <Sun className="w-5 h-5" />, color: 'from-yellow-500/20 to-amber-500/20', border: 'border-yellow-500/30',
    title: 'Exam Day Companion', subtitle: 'Step-by-step guide for the big day',
    sections: [
      {
        heading: '🌙 The Night Before',
        items: [
          'Pack everything: admit card, ID, stationery — do it tonight',
          'No new topics. Only light review of formula sheets',
          'Sleep by 10:30 PM. Set two alarms.',
          'Journaling prompt: "I have prepared for this. I am ready."',
        ],
      },
      {
        heading: '☀️ Exam Morning',
        items: [
          'Wake up with enough time — no rushing',
          'Eat a proper breakfast. Stay hydrated.',
          'Arrive 30 min early. Use this time to breathe, not revise',
          '5 minutes of box breathing in the car or waiting area',
        ],
      },
      {
        heading: '✍️ During the Exam',
        items: [
          'Read instructions carefully before starting',
          'Start with sections you\'re most confident in',
          'Don\'t panic if you blank — breathe, skip, return',
          'Use every minute — review before submitting',
        ],
      },
      {
        heading: '🎉 Post-Exam Decompression',
        items: [
          'Don\'t discuss answers right after — it only creates doubt',
          'Eat something you enjoy. You deserve it.',
          'Take 24 hours before analyzing performance',
          'Be gentle with yourself. You showed up. That\'s brave.',
        ],
      },
    ],
  },
  {
    id: 'weak-subjects', icon: <BookOpen className="w-5 h-5" />, color: 'from-rose-500/20 to-pink-500/20', border: 'border-rose-500/30',
    title: 'Subject Stress Handling', subtitle: 'Different support for different subjects',
    sections: [
      {
        heading: '😰 Weak / Difficult Subjects',
        items: [
          'Studying a weak subject = discomfort, not inability. These feelings are normal.',
          'Start with 15-minute sessions only — build up tolerance',
          'Celebrate micro-progress: "I understood 2 concepts today"',
          'Find one good explainer resource that clicks for you',
          'Don\'t compare your weak area to others\' strengths',
        ],
      },
      {
        heading: '💪 Strong But High-Pressure Subjects',
        items: [
          'Being good at something creates its own pressure — that\'s valid',
          'Protect your confidence: don\'t over-analyze minor errors',
          'Use this as an anchor subject when motivation dips',
          'Avoid the trap of only practicing easy problems to feel good',
        ],
      },
      {
        heading: '🎯 Focus Sprint Protocol',
        items: [
          'Set a timer: 25 minutes of focused work, no distractions',
          'AI check-in: "What am I working on? Why does it matter?"',
          'Mid-sprint pause (at 12 min): Is this still productive?',
          'End-sprint review: "What did I actually learn/complete?"',
          '5-minute break, then decide: continue or switch topic',
        ],
      },
    ],
  },
  {
    id: 'time-focus', icon: <Clock className="w-5 h-5" />, color: 'from-emerald-500/20 to-teal-500/20', border: 'border-emerald-500/30',
    title: 'Focus & Time Support', subtitle: 'Structure without rigidity',
    sections: [
      {
        heading: '📅 AI-Suggested Study Structure',
        items: [
          'Morning: Hardest subject when mind is freshest (first 2–3 hours)',
          'Mid-day: Moderate subjects + practice problems',
          'Post-lunch: Light review, formula revision, or easy reading',
          'Evening: Weak areas with active learning (not passive reading)',
          'Night: Quick revision + journaling + wind-down',
        ],
      },
      {
        heading: '😤 Procrastination Interventions',
        items: [
          'The "2-Minute Rule": If it takes 2 min, do it now. Build momentum.',
          'If you haven\'t started: open the book, write ONE heading. That\'s all.',
          'Identify the REAL reason: fear? boredom? overwhelm? fatigue?',
          'Tell yourself: "I don\'t have to finish it. I just have to start."',
          'Use temptation bundling: pair study with something enjoyable',
        ],
      },
      {
        heading: '🎯 Perfectionism Traps',
        items: [
          'Done > Perfect. A completed chapter beats a perfect-looking to-do list.',
          'Set time limits on tasks — perfectionism needs boundaries',
          '"What\'s good enough for today?" is a valid question.',
          'Progress is not linear. Messy learning is still learning.',
        ],
      },
    ],
  },
  {
    id: 'wellbeing-plan', icon: <Heart className="w-5 h-5" />, color: 'from-purple-500/20 to-violet-500/20', border: 'border-purple-500/30',
    title: 'Weekly Wellbeing Plan', subtitle: 'Sustainable structure for the long haul',
    sections: [
      {
        heading: '📆 Suggested Weekly Routine',
        items: [
          'Daily: 2-min check-in + 10 min journaling',
          'Mon/Wed/Fri: 5-min breathing exercise before study',
          'Tue/Thu: 10-min body scan or grounding practice',
          'Weekend: Longer reflection + positive memory review',
          'Weekly: Review your mood chart and identify one pattern',
        ],
      },
      {
        heading: '🌿 Non-Negotiable Self-Care',
        items: [
          '7–8 hours of sleep: more important than 1 extra hour of study',
          'One proper meal per day (at least)',
          '20+ minutes of movement: walk, stretch, anything',
          'One "guilt-free" activity per week that has nothing to do with prep',
          'One honest conversation per week with someone who supports you',
        ],
      },
    ],
  },
];

export const ExamSupport: React.FC = () => {
  const { examProfile } = useAppStore();
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const active = MODULES.find(m => m.id === activeModule);

  if (active) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <button onClick={() => { setActiveModule(null); setExpandedSection(null); }}
          className="flex items-center gap-2 text-violet-400 hover:text-violet-300 mb-6 transition-colors text-sm">
          ← Back to Modules
        </button>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className={`bg-gradient-to-br ${active.color} border ${active.border} rounded-3xl p-6 mb-6`}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-white">
                {active.icon}
              </div>
              <div>
                <h2 className="text-white font-bold text-lg">{active.title}</h2>
                <p className="text-violet-300 text-sm">{active.subtitle}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {active.sections.map((section, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <button onClick={() => setExpandedSection(expandedSection === `${i}` ? null : `${i}`)}
                  className="w-full flex items-center justify-between p-4 text-left">
                  <h3 className="text-white font-semibold text-sm">{section.heading}</h3>
                  {expandedSection === `${i}` ? <ChevronDown className="w-4 h-4 text-violet-400" /> : <ChevronRight className="w-4 h-4 text-violet-400" />}
                </button>
                <AnimatePresence>
                  {expandedSection === `${i}` && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                      <div className="px-4 pb-4 border-t border-white/10 pt-3 space-y-2">
                        {section.items.map((item, j) => (
                          <div key={j} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-violet-400 rounded-full mt-2 flex-shrink-0" />
                            <p className="text-violet-200 text-sm leading-relaxed">{item}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-bold text-white">Exam Support</h1>
        <p className="text-violet-300 text-sm mt-1">
          Tailored support for every phase of your journey
          {examProfile && <span> · Preparing for <strong className="text-violet-200">{examProfile.exams.join(', ')}</strong></span>}
        </p>
      </motion.div>

      {/* Burnout Alert */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 mb-6 flex items-start gap-3">
        <Zap className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-amber-300 font-semibold text-sm">Burnout Prevention Reminder</p>
          <p className="text-amber-400 text-xs mt-1">Sustainable prep beats sprint-and-crash. Schedule rest like a study session. Your brain consolidates learning during downtime.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {MODULES.map((module, i) => (
          <motion.button key={module.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            onClick={() => { setActiveModule(module.id); setExpandedSection('0'); }}
            className={`bg-gradient-to-br ${module.color} border ${module.border} rounded-2xl p-5 text-left transition-all group`}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-violet-300">
                {module.icon}
              </div>
              <ChevronRight className="w-4 h-4 text-violet-500 group-hover:text-violet-300 transition-colors" />
            </div>
            <h3 className="text-white font-bold mb-1">{module.title}</h3>
            <p className="text-violet-300 text-xs leading-relaxed">{module.subtitle}</p>
            <div className="mt-3 text-violet-500 text-xs">
              {module.sections.length} sections
            </div>
          </motion.button>
        ))}
      </div>

      {/* Safety note */}
      <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
        <p className="text-violet-400 text-xs">
          If exam stress is severely impacting your daily life or you're having thoughts of self-harm, please reach out:<br />
          <span className="text-white font-semibold">iCall: 9152987821</span> · <span className="text-white font-semibold">Vandrevala Foundation: 1860-2662-345</span>
        </p>
      </div>
    </div>
  );
};
