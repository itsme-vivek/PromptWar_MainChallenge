import React from 'react';
import { motion } from 'framer-motion';
import { X, Phone, Heart, AlertCircle } from 'lucide-react';

interface CrisisSupportProps {
  onClose: () => void;
}

const HELPLINES = [
  { name: 'iCall (India)', number: '9152987821', hours: 'Mon–Sat, 8am–10pm' },
  { name: 'Vandrevala Foundation', number: '1860-2662-345', hours: '24/7' },
  { name: 'NIMHANS Helpline', number: '080-46110007', hours: '24/7' },
  { name: 'Snehi Foundation', number: '044-24640050', hours: '24/7' },
  { name: 'iCall (Students)', number: '9152987821', hours: 'Dedicated for students' },
];

export const CrisisSupport: React.FC<CrisisSupportProps> = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-gradient-to-br from-indigo-950 to-purple-950 border border-rose-500/30 rounded-3xl p-6 max-w-md w-full"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-rose-500/20 rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <h2 className="text-white font-bold">You're Not Alone</h2>
              <p className="text-rose-300 text-xs">Immediate support is available</p>
            </div>
          </div>
          <button onClick={onClose} className="text-violet-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-4 mb-5">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
            <p className="text-rose-200 text-sm leading-relaxed">
              If you're feeling unsafe, thinking about hurting yourself, or in a mental health crisis — please reach out to a professional right now. These feelings are real and you deserve support.
            </p>
          </div>
        </div>

        <div className="space-y-2 mb-5">
          {HELPLINES.map((line) => (
            <div key={line.name} className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center gap-3">
              <div className="w-8 h-8 bg-violet-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-violet-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white text-sm font-semibold">{line.name}</div>
                <div className="text-violet-400 text-xs">{line.hours}</div>
              </div>
              <a href={`tel:${line.number.replace(/-/g, '')}`}
                className="text-violet-300 font-bold text-sm bg-violet-500/20 px-3 py-1.5 rounded-lg hover:bg-violet-500/30 transition-all flex-shrink-0">
                {line.number}
              </a>
            </div>
          ))}
        </div>

        <div className="bg-violet-500/10 border border-violet-500/20 rounded-xl p-4 mb-4">
          <p className="text-violet-300 text-sm font-semibold mb-2">While you wait for support:</p>
          <ul className="space-y-1">
            {[
              'Tell someone you trust how you\'re feeling',
              'Go to a safe place — a family member, friend, or neighbor',
              'If in immediate danger, call 112 (Emergency)',
              'Text a friend: "I\'m having a hard time. Can you call me?"',
            ].map((tip, i) => (
              <li key={i} className="text-violet-300 text-xs flex items-start gap-2">
                <span className="text-violet-400 flex-shrink-0">{i + 1}.</span> {tip}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-center text-violet-500 text-xs">
          MindPrep is not a crisis service. Please use the numbers above for immediate help.
        </p>
      </motion.div>
    </motion.div>
  );
};
