import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, Check, Wind, Brain, Sun, Moon, Coffee, Heart, X } from 'lucide-react';
import { useAppStore, generateId } from '../store/useAppStore';

interface Tool {
  id: string;
  category: string;
  title: string;
  description: string;
  duration: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
  steps?: string[];
  type: 'breathing' | 'grounding' | 'mindfulness' | 'break' | 'sleep';
}

const TOOLS: Tool[] = [
  {
    id: 'box-breathing', category: 'Breathing', title: 'Box Breathing', description: 'Slow your nervous system in 4 minutes. Perfect before a mock.',
    duration: '4 min', icon: <Wind className="w-5 h-5" />, color: 'text-cyan-400', gradient: 'from-cyan-500/20 to-blue-500/20',
    type: 'breathing',
    steps: ['Breathe IN slowly... 4 counts', 'HOLD your breath... 4 counts', 'Breathe OUT slowly... 4 counts', 'HOLD empty... 4 counts'],
  },
  {
    id: '478-breathing', category: 'Breathing', title: '4-7-8 Breathing', description: 'A calming technique for anxiety and pre-sleep tension.',
    duration: '3 min', icon: <Wind className="w-5 h-5" />, color: 'text-blue-400', gradient: 'from-blue-500/20 to-indigo-500/20',
    type: 'breathing',
    steps: ['Breathe IN through nose... 4 counts', 'HOLD your breath... 7 counts', 'Breathe OUT through mouth... 8 counts', 'Repeat 3 more times'],
  },
  {
    id: 'grounding-54321', category: 'Grounding', title: '5-4-3-2-1 Grounding', description: 'Anchor yourself to the present moment. Use when panic hits.',
    duration: '3 min', icon: <Brain className="w-5 h-5" />, color: 'text-purple-400', gradient: 'from-purple-500/20 to-violet-500/20',
    type: 'grounding',
    steps: ['Name 5 things you can SEE right now', 'Name 4 things you can TOUCH', 'Name 3 things you can HEAR', 'Name 2 things you can SMELL', 'Name 1 thing you can TASTE'],
  },
  {
    id: 'muscle-relax', category: 'Grounding', title: 'Progressive Muscle Relax', description: 'Release physical tension stored from hours of studying.',
    duration: '7 min', icon: <Heart className="w-5 h-5" />, color: 'text-rose-400', gradient: 'from-rose-500/20 to-pink-500/20',
    type: 'grounding',
    steps: ['Tense your feet & toes for 5 seconds, then release', 'Tense your calves for 5 seconds, then release', 'Tense your thighs for 5 seconds, then release', 'Tense your stomach for 5 seconds, then release', 'Tense your shoulders for 5 seconds, then release', 'Tense your hands for 5 seconds, then release', 'Notice your whole body feeling heavy and relaxed'],
  },
  {
    id: 'gratitude', category: 'Mindfulness', title: 'Gratitude Pause', description: 'Shift perspective in 3 minutes. Works when morale dips.',
    duration: '3 min', icon: <Sun className="w-5 h-5" />, color: 'text-yellow-400', gradient: 'from-yellow-500/20 to-amber-500/20',
    type: 'mindfulness',
    steps: ['Write down 1 thing about today you\'re grateful for — any size', 'Write 1 thing about YOUR EFFORT you\'re proud of', 'Write 1 thing you\'re looking forward to, even small', 'Read them back. Let them land. They\'re real.'],
  },
  {
    id: 'body-scan', category: 'Mindfulness', title: 'Quick Body Scan', description: 'Check in with your body after long study sessions.',
    duration: '5 min', icon: <Sparkles className="w-5 h-5" />, color: 'text-violet-400', gradient: 'from-violet-500/20 to-purple-500/20',
    type: 'mindfulness',
    steps: ['Close your eyes and take 3 deep breaths', 'Notice your feet — heavy? Warm? Any tension?', 'Scan up: legs, hips, stomach, chest', 'Feel your shoulders and neck — let them drop', 'Take one more deep breath and open your eyes slowly'],
  },
  {
    id: 'study-break', category: 'Study Break', title: 'Energizing Break', description: 'Recharge in 5 minutes without derailing your momentum.',
    duration: '5 min', icon: <Coffee className="w-5 h-5" />, color: 'text-orange-400', gradient: 'from-orange-500/20 to-amber-500/20',
    type: 'break',
    steps: ['Stand up and stretch your arms overhead', 'Do 10 neck rolls left and right', 'Drink a full glass of water', 'Step outside or near a window for 2 minutes', 'Come back: set 1 clear intention for the next sprint'],
  },
  {
    id: 'pomodoro-reset', category: 'Study Break', title: 'Pomodoro Reset', description: 'A quick mid-sprint reset to maintain focus quality.',
    duration: '3 min', icon: <Coffee className="w-5 h-5" />, color: 'text-red-400', gradient: 'from-red-500/20 to-rose-500/20',
    type: 'break',
    steps: ['Step away from your desk completely', 'Do 20 star jumps or walk around', 'Close your eyes for 60 seconds', 'Set your next 25-minute task before sitting down'],
  },
  {
    id: 'sleep-wind-down', category: 'Sleep', title: 'Sleep Wind-down', description: 'A calming routine to help you sleep despite exam stress.',
    duration: '10 min', icon: <Moon className="w-5 h-5" />, color: 'text-indigo-400', gradient: 'from-indigo-500/20 to-blue-500/20',
    type: 'sleep',
    steps: ['Dim your screen and put the phone face-down', 'Write 3 things that went okay today in your journal', 'Do the 4-7-8 breathing exercise twice', 'Remind yourself: "I have done what I can today. Tomorrow I continue."', 'Close your eyes and breathe slowly until you drift off'],
  },
];

const BREATHING_SEQUENCES: Record<string, { counts: number[]; labels: string[]; color: string }> = {
  'box-breathing': { counts: [4, 4, 4, 4], labels: ['Inhale', 'Hold', 'Exhale', 'Hold'], color: '#06b6d4' },
  '478-breathing': { counts: [4, 7, 8, 0], labels: ['Inhale', 'Hold', 'Exhale', ''], color: '#3b82f6' },
};

const BreathingExercise: React.FC<{ tool: Tool; onClose: () => void }> = ({ tool, onClose }) => {
  const sequence = BREATHING_SEQUENCES[tool.id];
  const [phase, setPhase] = useState(0);
  const [count, setCount] = useState(sequence.counts[0]);
  const [running, setRunning] = useState(false);
  const [cycles, setCycles] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setCount(prev => {
        if (prev <= 1) {
          setPhase(p => {
            let nextPhase = (p + 1) % sequence.counts.length;
            while (sequence.counts[nextPhase] === 0) nextPhase = (nextPhase + 1) % sequence.counts.length;
            if (nextPhase === 0) setCycles(c => c + 1);
            setCount(sequence.counts[nextPhase]);
            return nextPhase;
          });
          return sequence.counts[phase];
        }
        return prev - 1;
      });
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, phase]);

  const phaseProgress = (sequence.counts[phase] - count + 1) / sequence.counts[phase];
  const isExpand = phase === 0;
  const scale = isExpand ? 0.5 + phaseProgress * 0.5 : phase === 2 ? 1 - phaseProgress * 0.5 : 0.75;

  return (
    <div className="text-center">
      <div className="relative flex items-center justify-center mb-8 mt-4" style={{ height: 200 }}>
        <motion.div animate={{ scale }} transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="w-40 h-40 rounded-full flex items-center justify-center"
          style={{ background: `radial-gradient(circle, ${sequence.color}40 0%, ${sequence.color}20 60%, transparent 100%)`, border: `2px solid ${sequence.color}60` }}>
          <div>
            <div className="text-white text-4xl font-bold">{count}</div>
            <div className="text-violet-300 text-sm">{sequence.labels[phase]}</div>
          </div>
        </motion.div>
        {[...Array(8)].map((_, i) => (
          <motion.div key={i} className="absolute w-2 h-2 rounded-full"
            style={{ background: sequence.color, opacity: 0.4, left: '50%', top: '50%', transformOrigin: '0 0' }}
            animate={{ x: Math.cos(i * Math.PI / 4) * (60 + scale * 40), y: Math.sin(i * Math.PI / 4) * (60 + scale * 40), opacity: running ? 0.6 : 0.2 }}
            transition={{ duration: 0.5 }} />
        ))}
      </div>
      <div className="text-violet-300 text-sm mb-6">Cycles completed: <span className="text-white font-bold">{cycles}</span></div>
      <div className="flex gap-3 justify-center">
        <button onClick={() => setRunning(!running)}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all ${running ? 'bg-orange-500 hover:bg-orange-400' : 'bg-emerald-500 hover:bg-emerald-400'}`}>
          {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {running ? 'Pause' : 'Start'}
        </button>
        <button onClick={() => { setPhase(0); setCount(sequence.counts[0]); setRunning(false); setCycles(0); }}
          className="px-4 py-3 bg-white/10 text-violet-300 rounded-xl hover:bg-white/20 transition-all">
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const StepExercise: React.FC<{ tool: Tool; onComplete: () => void }> = ({ tool, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState<boolean[]>((tool.steps || []).map(() => false));

  const toggleStep = (i: number) => {
    const next = [...completed];
    next[i] = !next[i];
    setCompleted(next);
  };

  const allDone = completed.every(Boolean);

  return (
    <div>
      <div className="space-y-3 mb-6">
        {(tool.steps || []).map((step, i) => (
          <motion.button key={i} onClick={() => { toggleStep(i); if (i === currentStep) setCurrentStep(i + 1); }}
            className={`w-full flex items-start gap-3 p-4 rounded-xl text-left transition-all ${completed[i] ? 'bg-emerald-500/20 border border-emerald-500/30' : i === currentStep ? 'bg-violet-500/20 border border-violet-500/30' : 'bg-white/5 border border-white/10'}`}>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${completed[i] ? 'border-emerald-400 bg-emerald-500' : 'border-violet-500'}`}>
              {completed[i] && <Check className="w-3 h-3 text-white" />}
            </div>
            <p className={`text-sm leading-relaxed ${completed[i] ? 'text-emerald-300 line-through opacity-70' : 'text-violet-200'}`}>{step}</p>
          </motion.button>
        ))}
      </div>
      {allDone && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="text-center bg-emerald-500/20 border border-emerald-500/30 rounded-2xl p-4 mb-4">
          <p className="text-emerald-300 font-semibold">✅ Well done! You completed this exercise.</p>
          <p className="text-emerald-400 text-sm mt-1">Notice how you feel right now vs. when you started.</p>
        </motion.div>
      )}
      <button onClick={onComplete} className="w-full bg-gradient-to-r from-violet-500 to-indigo-500 text-white py-3 rounded-xl font-semibold hover:from-violet-400 hover:to-indigo-400 transition-all">
        {allDone ? 'Great — done! ✨' : 'Mark Complete'}
      </button>
    </div>
  );
};

const CATEGORIES = ['All', 'Breathing', 'Grounding', 'Mindfulness', 'Study Break', 'Sleep'];

export const CopingTools: React.FC = () => {
  const { addCopingSession } = useAppStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTool, setActiveTool] = useState<Tool | null>(null);

  const filtered = activeCategory === 'All' ? TOOLS : TOOLS.filter(t => t.category === activeCategory);

  const handleComplete = (tool: Tool) => {
    addCopingSession({ id: generateId(), date: new Date().toISOString(), type: tool.title, duration: parseInt(tool.duration), helpful: null });
    setActiveTool(null);
  };

  if (activeTool) {
    const isBreathing = activeTool.id in BREATHING_SEQUENCES;
    return (
      <div className="p-6 max-w-lg mx-auto">
        <button onClick={() => setActiveTool(null)} className="flex items-center gap-2 text-violet-400 hover:text-violet-300 mb-6 transition-colors">
          <X className="w-4 h-4" /> Back to Tools
        </button>
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${activeTool.gradient}`}>
              <span className={activeTool.color}>{activeTool.icon}</span>
            </div>
            <div>
              <h2 className="text-white font-bold">{activeTool.title}</h2>
              <span className="text-violet-400 text-xs">{activeTool.duration} · {activeTool.category}</span>
            </div>
          </div>
          <p className="text-violet-300 text-sm mb-6">{activeTool.description}</p>
          {isBreathing ? (
            <BreathingExercise tool={activeTool} onClose={() => setActiveTool(null)} />
          ) : (
            <StepExercise tool={activeTool} onComplete={() => handleComplete(activeTool)} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-bold text-white">Coping Tools</h1>
        <p className="text-violet-300 text-sm mt-1">Evidence-based strategies for exam stress</p>
      </motion.div>

      {/* Situation-based quick picks */}
      <div className="bg-gradient-to-r from-violet-500/20 to-indigo-500/20 border border-violet-500/30 rounded-2xl p-5 mb-6">
        <h3 className="text-white font-semibold mb-3">🎯 Situation-based picks</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {[
            { label: 'Before mock exam', toolId: 'box-breathing' },
            { label: 'After bad score', toolId: 'gratitude' },
            { label: 'Can\'t focus', toolId: 'pomodoro-reset' },
            { label: 'Panic attack', toolId: 'grounding-54321' },
            { label: 'Late night overthinking', toolId: '478-breathing' },
            { label: 'Body is tense', toolId: 'muscle-relax' },
          ].map(s => {
            const tool = TOOLS.find(t => t.id === s.toolId)!;
            return (
              <button key={s.label} onClick={() => setActiveTool(tool)}
                className="text-left bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl p-3 transition-all">
                <div className="text-xs text-violet-300 mb-1">{s.label}</div>
                <div className="text-white text-xs font-semibold">{tool.title} →</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-5">
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === cat ? 'bg-violet-500 text-white' : 'bg-white/10 text-violet-300 hover:bg-white/20'}`}>
            {cat}
          </button>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map((tool, i) => (
          <motion.button key={tool.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            onClick={() => setActiveTool(tool)}
            className={`bg-gradient-to-br ${tool.gradient} border border-white/10 rounded-2xl p-5 text-left hover:scale-102 transition-all group`}>
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center ${tool.color}`}>
                {tool.icon}
              </div>
              <span className="text-violet-500 text-xs bg-white/10 px-2 py-1 rounded-lg">{tool.duration}</span>
            </div>
            <h3 className="text-white font-semibold mb-1">{tool.title}</h3>
            <p className="text-violet-300 text-xs leading-relaxed mb-3">{tool.description}</p>
            <div className="flex items-center gap-1 text-violet-400 text-xs group-hover:text-violet-300 transition-colors">
              Start exercise <ChevronRight className="w-3 h-3" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
