import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Plus, Sparkles, ChevronDown, ChevronUp, X, Mic, MessageSquare } from 'lucide-react';
import { useAppStore, generateId } from '../store/useAppStore';
import { format } from 'date-fns';

const SMART_PROMPTS = [
  "What worried you most during your study session today?",
  "Describe one win today, however small.",
  "What would you tell a friend who had the same day you had?",
  "What's one thing about tomorrow you're looking forward to?",
  "If your stress had a shape, what would it look like? Why?",
  "What subject felt hardest today — and what made it hard?",
  "Write about a moment this week when you felt proud of yourself.",
  "What thought keeps repeating in your mind? What does it need?",
  "Describe your ideal study day. What's different from today?",
  "What are you grateful for in your prep journey, even a little?",
  "If you scored perfectly tomorrow, what would change? What wouldn't?",
  "What do you wish you could say out loud but haven't?",
];

const EMOTION_KEYWORDS: Record<string, string[]> = {
  anxiety: ['anxious', 'worried', 'nervous', 'scared', 'fear', 'panic', 'stressed', 'overwhelmed'],
  frustration: ['frustrated', 'angry', 'irritated', 'unfair', 'annoyed', 'hate', 'useless'],
  sadness: ['sad', 'lonely', 'cry', 'tears', 'hopeless', 'empty', 'low', 'depressed', 'awful'],
  guilt: ['guilty', 'shame', 'blame', 'fault', 'wasted', 'procrastinat'],
  motivation: ['motivated', 'excited', 'determined', 'ready', 'focused', 'productive'],
  hope: ['hope', 'better', 'tomorrow', 'improve', 'progress', 'positive', 'grateful'],
  relief: ['relief', 'finally', 'done', 'finished', 'break', 'rest', 'relax'],
  'self-doubt': ['can\'t', 'not good enough', 'stupid', 'fail', 'behind', 'too late', 'impossible'],
};

const TRIGGER_KEYWORDS: Record<string, string[]> = {
  physics: ['physics', 'mechanics', 'thermodynamics', 'optics', 'waves'],
  chemistry: ['chemistry', 'organic', 'reactions', 'inorganic', 'mol'],
  mathematics: ['maths', 'math', 'calculus', 'algebra', 'geometry', 'integration'],
  'family pressure': ['family', 'parents', 'mom', 'dad', 'relatives', 'expectations'],
  'mock results': ['mock', 'score', 'rank', 'result', 'marks', 'test'],
  comparison: ['compare', 'cousin', 'friend', 'others', 'topper', 'rank'],
  procrastination: ['procrastinat', 'lazy', 'distract', 'phone', 'wasted time'],
  'time pressure': ['time', 'late', 'deadline', 'exam date', 'days left', 'running out'],
};

function analyzeText(text: string): { emotions: string[]; triggers: string[]; sentiment: 'positive' | 'neutral' | 'negative' } {
  const lower = text.toLowerCase();
  const emotions: string[] = [];
  const triggers: string[] = [];
  let posCount = 0, negCount = 0;

  for (const [emotion, keywords] of Object.entries(EMOTION_KEYWORDS)) {
    if (keywords.some(k => lower.includes(k))) {
      emotions.push(emotion);
      if (['motivation', 'hope', 'relief'].includes(emotion)) posCount++;
      else negCount++;
    }
  }

  for (const [trigger, keywords] of Object.entries(TRIGGER_KEYWORDS)) {
    if (keywords.some(k => lower.includes(k))) triggers.push(trigger);
  }

  const sentiment = posCount > negCount ? 'positive' : negCount > posCount ? 'negative' : 'neutral';
  return { emotions, triggers, sentiment };
}

const SENTIMENT_COLORS = {
  positive: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30',
  neutral: 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30',
  negative: 'text-rose-400 bg-rose-500/20 border-rose-500/30',
};

const EMOTION_COLORS: Record<string, string> = {
  anxiety: 'bg-orange-500/20 text-orange-300',
  frustration: 'bg-red-500/20 text-red-300',
  sadness: 'bg-blue-500/20 text-blue-300',
  guilt: 'bg-rose-500/20 text-rose-300',
  motivation: 'bg-emerald-500/20 text-emerald-300',
  hope: 'bg-cyan-500/20 text-cyan-300',
  relief: 'bg-teal-500/20 text-teal-300',
  'self-doubt': 'bg-purple-500/20 text-purple-300',
};

export const Journal: React.FC = () => {
  const { journalEntries, addJournalEntry } = useAppStore();
  const [view, setView] = useState<'list' | 'new'>('list');
  const [content, setContent] = useState('');
  const [activePrompt, setActivePrompt] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [currentPromptIdx, setCurrentPromptIdx] = useState(0);

  const analysis = content.length > 20 ? analyzeText(content) : null;

  const handleSave = () => {
    if (content.trim().length < 10) return;
    const { emotions, triggers, sentiment } = analyzeText(content);
    addJournalEntry({
      id: generateId(),
      date: format(new Date(), 'yyyy-MM-dd'),
      content,
      prompt: activePrompt || undefined,
      emotions,
      triggers,
      sentiment,
    });
    setContent('');
    setActivePrompt('');
    setView('list');
  };

  const shufflePrompt = () => {
    const idx = (currentPromptIdx + 1) % SMART_PROMPTS.length;
    setCurrentPromptIdx(idx);
    setActivePrompt(SMART_PROMPTS[idx]);
  };

  const sortedEntries = [...journalEntries].reverse();

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Journal</h1>
          <p className="text-violet-300 text-sm mt-1">Your private space to process and reflect</p>
        </div>
        <button onClick={() => setView(view === 'new' ? 'list' : 'new')}
          className="flex items-center gap-2 bg-violet-500 hover:bg-violet-400 text-white px-4 py-2.5 rounded-xl font-semibold transition-all text-sm">
          {view === 'new' ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {view === 'new' ? 'Cancel' : 'New Entry'}
        </button>
      </motion.div>

      <AnimatePresence mode="wait">
        {view === 'new' ? (
          <motion.div key="new" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {/* Smart Prompt */}
            <div className="bg-indigo-500/20 border border-indigo-500/30 rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-indigo-300 text-sm font-medium">
                  <Sparkles className="w-4 h-4" /> AI-Generated Prompt
                </div>
                <button onClick={shufflePrompt} className="text-indigo-400 text-xs hover:text-indigo-300 transition-colors">
                  Try another →
                </button>
              </div>
              {activePrompt ? (
                <p className="text-white text-sm leading-relaxed">"{activePrompt}"</p>
              ) : (
                <button onClick={shufflePrompt} className="text-indigo-300 text-sm hover:text-white transition-colors">
                  ✨ Get a writing prompt
                </button>
              )}
            </div>

            {/* Write Area */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <MessageSquare className="w-4 h-4 text-violet-400" />
                <span className="text-violet-300 text-sm font-medium">{format(new Date(), 'EEEE, MMMM d')}</span>
                <button className="ml-auto text-violet-500 hover:text-violet-400 transition-colors" title="Voice input (coming soon)">
                  <Mic className="w-4 h-4" />
                </button>
              </div>
              <textarea
                value={content}
                onChange={e => setContent(e.target.value)}
                rows={10}
                placeholder={activePrompt || "Start writing freely... this is your safe space. No judgment, no grammar rules — just you and your thoughts."}
                className="w-full bg-transparent text-white placeholder-violet-600 text-sm leading-relaxed resize-none focus:outline-none"
              />
              <div className="text-violet-600 text-xs text-right">{content.length} characters</div>
            </div>

            {/* Live Analysis */}
            {analysis && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-4">
                <div className="text-violet-300 text-xs font-medium mb-3">✨ Live Analysis</div>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className={`text-xs px-2 py-1 rounded-lg border font-medium ${SENTIMENT_COLORS[analysis.sentiment]}`}>
                    {analysis.sentiment === 'positive' ? '😊' : analysis.sentiment === 'negative' ? '😔' : '😐'} {analysis.sentiment}
                  </span>
                  {analysis.emotions.map(e => (
                    <span key={e} className={`text-xs px-2 py-1 rounded-lg ${EMOTION_COLORS[e] || 'bg-white/10 text-violet-300'}`}>
                      {e}
                    </span>
                  ))}
                </div>
                {analysis.triggers.length > 0 && (
                  <div className="text-violet-400 text-xs">
                    Detected topics: {analysis.triggers.map(t => <span key={t} className="text-violet-300 font-medium">{t}</span>).reduce((prev, curr) => <>{prev}, {curr}</>)}
                  </div>
                )}
              </motion.div>
            )}

            <div className="flex gap-3">
              <button onClick={() => setView('list')} className="px-6 py-3 bg-white/10 text-violet-200 rounded-xl hover:bg-white/20 transition-all">
                Discard
              </button>
              <button onClick={handleSave} disabled={content.trim().length < 10}
                className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-3 rounded-xl font-semibold hover:from-blue-400 hover:to-indigo-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed">
                Save Entry 📝
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {sortedEntries.length === 0 ? (
              <div className="text-center py-16">
                <BookOpen className="w-12 h-12 text-violet-600 mx-auto mb-4" />
                <p className="text-violet-400">No journal entries yet. Start writing!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sortedEntries.map(entry => (
                  <motion.div key={entry.id} layout className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                    <button onClick={() => setExpandedId(expandedId === entry.id ? null : entry.id)}
                      className="w-full p-4 text-left flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-xs px-2 py-0.5 rounded-md border ${SENTIMENT_COLORS[entry.sentiment]}`}>
                            {entry.sentiment}
                          </span>
                          <span className="text-violet-500 text-xs">{format(new Date(entry.date + 'T00:00:00'), 'MMM d, yyyy')}</span>
                        </div>
                        <p className="text-violet-200 text-sm line-clamp-2 leading-relaxed">{entry.content}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {entry.emotions.slice(0, 3).map(e => (
                            <span key={e} className={`text-xs px-1.5 py-0.5 rounded ${EMOTION_COLORS[e] || 'bg-white/10 text-violet-400'}`}>{e}</span>
                          ))}
                        </div>
                      </div>
                      {expandedId === entry.id ? <ChevronUp className="w-4 h-4 text-violet-400 flex-shrink-0 mt-1" /> : <ChevronDown className="w-4 h-4 text-violet-400 flex-shrink-0 mt-1" />}
                    </button>
                    <AnimatePresence>
                      {expandedId === entry.id && (
                        <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                          <div className="px-4 pb-4 border-t border-white/10 pt-4">
                            {entry.prompt && (
                              <div className="bg-indigo-500/10 rounded-xl p-3 mb-3">
                                <p className="text-indigo-300 text-xs italic">Prompt: "{entry.prompt}"</p>
                              </div>
                            )}
                            <p className="text-violet-200 text-sm leading-relaxed whitespace-pre-wrap">{entry.content}</p>
                            {entry.triggers.length > 0 && (
                              <div className="mt-4">
                                <p className="text-violet-500 text-xs mb-2">Stress triggers detected:</p>
                                <div className="flex flex-wrap gap-1">
                                  {entry.triggers.map(t => (
                                    <span key={t} className="text-xs bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-md">{t}</span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
