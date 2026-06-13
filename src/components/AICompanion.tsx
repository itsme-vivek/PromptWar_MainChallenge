import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, RefreshCw, Heart } from 'lucide-react';
import { useAppStore, generateId } from '../store/useAppStore';
import { format } from 'date-fns';

const COMPANION_PERSONAS: Record<string, { greeting: string; style: string }> = {
  gentle: {
    greeting: "Hey, I'm so glad you're here 💜 I'm your MindPrep companion. This is a safe, judgment-free space. How are you feeling today?",
    style: 'warm, nurturing, validating'
  },
  neutral: {
    greeting: "Hello! I'm MindPrep, your wellness companion. I'm here to listen and provide balanced support. What's on your mind today?",
    style: 'balanced, clear, practical'
  },
  'pep-talk': {
    greeting: "Hey champion! 🔥 MindPrep here — ready to help you crush whatever you're facing today! What's going on?",
    style: 'energetic, motivating, direct'
  },
};

const AI_RESPONSES: Record<string, string[]> = {
  stress: [
    "I hear you — that sounds really stressful. Exam pressure can feel overwhelming, especially when it all piles up at once. 💙\n\nLet's break this down together. What's the #1 thing stressing you most right now?",
    "That's a lot to carry. You don't have to figure everything out today. Right now, let's just focus on this moment.\n\nCan you tell me more about what's happening? I'm listening.",
  ],
  anxiety: [
    "Feeling anxious before a big exam is incredibly common — and that feeling doesn't mean you're not ready. It means you care.\n\nTry this: Take a slow breath in for 4 counts, hold for 2, out for 6. Do it 3 times.\n\n...How do you feel after that?",
    "Anxiety often lies to us — it says 'you're not prepared' when the truth is more complex. Let's challenge that thought.\n\nWhat specific fear is your anxiety focusing on right now?",
  ],
  motivation: [
    "That spark of motivation? Protect it fiercely! 🔥 It won't always be there, which is exactly why acting on it now matters.\n\nWhat do you want to tackle while this energy lasts?",
    "YES! I love this energy. The fact that you showed up today, even when things felt hard, shows incredible resilience.\n\nWhat's one thing you're going to do in the next hour that future-you will be proud of?",
  ],
  sad: [
    "I'm really sorry you're feeling this way. Low days are real, and they're hard — especially when you're under so much pressure. Your feelings are completely valid. 💙\n\nIs this sadness about something specific, or does it feel more like a general heaviness?",
    "Thank you for sharing that with me. When we're in the middle of exam prep, small things can feel enormous.\n\nRemember: one difficult day doesn't erase all the progress you've made. You've come further than you realize.",
  ],
  score: [
    "A difficult score can feel like a punch to the gut — I understand that. But I want to gently separate two things here:\n\n**Your score ≠ Your worth or potential.**\n\nScores show where you are in this moment, not your ceiling. What went wrong, and what do you think you need to work on?",
    "Bad mock results hurt, especially when you've worked hard. Let's not skip over that pain — it's real.\n\nThat said — every topper has had terrible mock results. The question is: what does this one teach you?",
  ],
  compare: [
    "Comparison is one of the quietest killers of study motivation. And social media makes it SO much worse.\n\nHere's the truth: you only see others' highlights, not their 3am doubts or the days they wanted to quit.\n\nYour only real competition is yesterday's version of you. How did you do compared to last week?",
  ],
  family: [
    "Family pressure can be one of the hardest things to deal with — especially when you know they love you but the weight still feels heavy.\n\nYou're navigating two things at once: your own pressure AND theirs. That takes a lot of energy.\n\nHave you been able to talk to anyone in your family about how this feels?",
  ],
  procrastination: [
    "Procrastination is almost never about laziness — it's usually about fear. Fear of failure, fear of not being perfect, sometimes even fear of success.\n\nWhat does starting feel like when you sit down to study? Is there a specific moment when you veer off track?",
    "Here's a gentle challenge: open your notebook and write just ONE heading. Just one. Don't write anything else yet.\n\nCan you do that right now? Tell me when you've done it.",
  ],
  burnout: [
    "What you're describing sounds like burnout — and it's a real, serious state, not weakness or laziness.\n\nBurnout means your system is telling you: 'I've given everything I have, I need to recover.'\n\nAre you sleeping enough? Eating regularly? Taking any breaks at all?",
  ],
  default: [
    "I hear you. Tell me more — what's been on your mind lately?",
    "Thank you for sharing that with me. How long have you been feeling this way?",
    "That makes a lot of sense given what you're going through. What do you feel like you need most right now?",
    "You're being really honest with yourself by saying this — that takes courage. What would feel like a small step forward today?",
    "I'm with you. You don't have to figure it all out at once. Let's just take it one thing at a time. What feels most urgent?",
  ],
};

function generateResponse(message: string, tone: string = 'gentle'): string {
  const lower = message.toLowerCase();
  let responses = AI_RESPONSES.default;

  if (lower.includes('stress') || lower.includes('overwhelm') || lower.includes('pressure')) responses = AI_RESPONSES.stress;
  else if (lower.includes('anxi') || lower.includes('panic') || lower.includes('nervous') || lower.includes('scared')) responses = AI_RESPONSES.anxiety;
  else if (lower.includes('motivat') || lower.includes('excited') || lower.includes('ready') || lower.includes('good')) responses = AI_RESPONSES.motivation;
  else if (lower.includes('sad') || lower.includes('cry') || lower.includes('low') || lower.includes('hopeless') || lower.includes('depress')) responses = AI_RESPONSES.sad;
  else if (lower.includes('score') || lower.includes('marks') || lower.includes('mock') || lower.includes('result') || lower.includes('fail')) responses = AI_RESPONSES.score;
  else if (lower.includes('compar') || lower.includes('topper') || lower.includes('better than') || lower.includes('everyone else')) responses = AI_RESPONSES.compare;
  else if (lower.includes('family') || lower.includes('parent') || lower.includes('mom') || lower.includes('dad')) responses = AI_RESPONSES.family;
  else if (lower.includes('procrastinat') || lower.includes('distract') || lower.includes('can\'t start') || lower.includes('haven\'t studied')) responses = AI_RESPONSES.procrastination;
  else if (lower.includes('burnout') || lower.includes('exhausted') || lower.includes('tired') || lower.includes('can\'t anymore')) responses = AI_RESPONSES.burnout;

  const base = responses[Math.floor(Math.random() * responses.length)];

  if (tone === 'pep-talk') {
    return base + '\n\n💪 You\'ve got this. I believe in you.';
  } else if (tone === 'neutral') {
    return base;
  }
  return base;
}

const QUICK_STARTERS = [
  "I'm feeling anxious about my exam",
  "Had a bad mock test result",
  "Can't focus today at all",
  "Family pressure is getting to me",
  "I keep comparing myself to others",
  "I'm feeling burnt out",
];

export const AICompanion: React.FC = () => {
  const { chatMessages, addChatMessage, personalGoals, journalEntries, checkIns } = useAppStore();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const tone = personalGoals?.tonePreference || 'gentle';
  const lastCheckIn = checkIns[checkIns.length - 1];
  const lastJournal = journalEntries[journalEntries.length - 1];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMsg = { id: generateId(), role: 'user' as const, content: messageText, timestamp: new Date().toISOString() };
    addChatMessage(userMsg);
    setInput('');
    setIsTyping(true);

    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));

    const response = generateResponse(messageText, tone);
    addChatMessage({ id: generateId(), role: 'assistant', content: response, timestamp: new Date().toISOString() });
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const contextualPrompt = lastCheckIn?.stress > 7
    ? `💙 I noticed your stress was quite high recently (${lastCheckIn.stress}/10). How are you doing now?`
    : lastJournal?.sentiment === 'negative'
    ? `I saw your last journal entry seemed tough. Want to talk about what's been going on?`
    : null;

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto">
      {/* Header */}
      <div className="p-6 border-b border-white/10 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold">AI Companion</h1>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-emerald-400 text-xs">Always here for you</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-violet-400 text-xs capitalize">{tone} mode</span>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="px-6 py-3 bg-amber-500/10 border-b border-amber-500/20">
        <p className="text-amber-300 text-xs text-center">
          💡 This AI companion provides emotional support only — not medical or diagnostic advice. For serious concerns, please consult a professional.
        </p>
      </div>

      {/* Context Banner */}
      {contextualPrompt && chatMessages.length <= 1 && (
        <div className="mx-6 mt-4 bg-violet-500/10 border border-violet-500/20 rounded-xl p-3 flex items-center justify-between">
          <p className="text-violet-300 text-sm">{contextualPrompt}</p>
          <button onClick={() => sendMessage(contextualPrompt.replace(/^[💙I].*?:\s*/, '').trim())} className="text-violet-400 text-xs hover:text-violet-300 ml-3 whitespace-nowrap">
            Tell me more →
          </button>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 min-h-0">
        {chatMessages.map((msg) => (
          <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                <Heart className="w-4 h-4 text-white" />
              </div>
            )}
            <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${msg.role === 'user'
              ? 'bg-violet-500 text-white rounded-br-md'
              : 'bg-white/10 text-violet-100 rounded-bl-md border border-white/10'
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              <p className="text-xs opacity-50 mt-1.5 text-right">
                {format(new Date(msg.timestamp), 'h:mm a')}
              </p>
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1.5">
                {[0, 1, 2].map(i => (
                  <motion.div key={i} className="w-2 h-2 bg-violet-400 rounded-full"
                    animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, delay: i * 0.2, repeat: Infinity }} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Starters */}
      {chatMessages.length <= 1 && (
        <div className="px-6 pb-3 overflow-x-auto">
          <div className="flex gap-2 pb-1">
            {QUICK_STARTERS.map((s) => (
              <button key={s} onClick={() => sendMessage(s)}
                className="whitespace-nowrap text-xs bg-white/10 hover:bg-white/20 border border-white/10 text-violet-300 px-3 py-2 rounded-xl transition-all flex-shrink-0">
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-white/10 flex-shrink-0">
        <div className="flex items-end gap-3 bg-white/5 border border-white/20 rounded-2xl p-3 focus-within:border-violet-500/60 transition-all">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder="Share what's on your mind..."
            className="flex-1 bg-transparent text-white placeholder-violet-500 text-sm resize-none focus:outline-none max-h-32 min-h-[20px]"
            style={{ height: 'auto' }}
            onInput={(e) => { const t = e.target as HTMLTextAreaElement; t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }}
          />
          <button onClick={() => sendMessage()} disabled={!input.trim() || isTyping}
            className="w-9 h-9 bg-violet-500 hover:bg-violet-400 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-all flex-shrink-0">
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-violet-600 text-xs text-center mt-2">Press Enter to send · Shift+Enter for new line</p>
      </div>
    </div>
  );
};
