import { create } from 'zustand';
import { format } from 'date-fns';

export type ExamType = 'NEET' | 'JEE' | 'CUET' | 'CAT' | 'GATE' | 'UPSC' | 'Other';
export type PrepStage = 'Just Started' | 'Early Prep' | 'Mid Prep' | 'Final Sprint' | 'Revision';
export type TonePreference = 'gentle' | 'pep-talk' | 'neutral';

export interface ExamProfile {
  exams: ExamType[];
  examDate: string;
  prepStage: PrepStage;
  targetScore: string;
  attemptNumber: string;
}

export interface WellbeingProfile {
  sleepHours: number;
  currentStressLevel: number;
  studyHoursPerDay: number;
  typicalWorries: string[];
  supportSystem: string[];
}

export interface PersonalGoals {
  wellbeingGoals: string[];
  tonePreference: TonePreference;
  quietHoursStart: string;
  quietHoursEnd: string;
}

export interface CheckIn {
  id: string;
  date: string;
  mood: number;
  stress: number;
  energy: number;
  tags: string[];
  note: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  content: string;
  prompt?: string;
  emotions: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
  triggers: string[];
}

export interface CopingSession {
  id: string;
  date: string;
  type: string;
  duration: number;
  helpful: boolean | null;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface MockTestResult {
  id: string;
  date: string;
  subject: string;
  score: number;
  maxScore: number;
  mood: number;
  notes: string;
}

export type AppView =
  | 'onboarding'
  | 'dashboard'
  | 'checkin'
  | 'journal'
  | 'companion'
  | 'coping'
  | 'insights'
  | 'exam-support'
  | 'profile'
  | 'settings';

interface AppStore {
  // Setup
  onboardingComplete: boolean;
  currentOnboardingStep: number;
  examProfile: ExamProfile | null;
  wellbeingProfile: WellbeingProfile | null;
  personalGoals: PersonalGoals | null;

  // Navigation
  currentView: AppView;
  previousView: AppView | null;

  // Daily data
  checkIns: CheckIn[];
  journalEntries: JournalEntry[];
  copingSessions: CopingSession[];
  chatMessages: ChatMessage[];
  mockTestResults: MockTestResult[];

  // UI state
  instantSupportActive: boolean;
  currentMoodLog: { type: string; timestamp: string } | null;
  streakCount: number;
  lastCheckInDate: string | null;

  // Actions
  setOnboardingComplete: (v: boolean) => void;
  setCurrentOnboardingStep: (step: number) => void;
  setExamProfile: (profile: ExamProfile) => void;
  setWellbeingProfile: (profile: WellbeingProfile) => void;
  setPersonalGoals: (goals: PersonalGoals) => void;
  setCurrentView: (view: AppView) => void;
  addCheckIn: (checkIn: CheckIn) => void;
  addJournalEntry: (entry: JournalEntry) => void;
  addCopingSession: (session: CopingSession) => void;
  addChatMessage: (msg: ChatMessage) => void;
  addMockTestResult: (result: MockTestResult) => void;
  setInstantSupportActive: (v: boolean) => void;
  setCurrentMoodLog: (log: { type: string; timestamp: string } | null) => void;
  updateStreakCount: () => void;
  clearAllData: () => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

// Sample data for demonstration
const sampleCheckIns: CheckIn[] = [
  { id: '1', date: '2024-12-15', mood: 6, stress: 7, energy: 5, tags: ['mock test', 'family pressure'], note: 'Tough mock today' },
  { id: '2', date: '2024-12-16', mood: 7, stress: 5, energy: 6, tags: ['study session'], note: 'Better focus today' },
  { id: '3', date: '2024-12-17', mood: 5, stress: 8, energy: 4, tags: ['procrastination', 'results'], note: 'Feeling behind' },
  { id: '4', date: '2024-12-18', mood: 8, stress: 4, energy: 7, tags: ['breakthrough'], note: 'Finally understood calculus' },
  { id: '5', date: '2024-12-19', mood: 6, stress: 6, energy: 5, tags: ['fatigue', 'mock test'], note: 'Exhausted but pushed through' },
  { id: '6', date: '2024-12-20', mood: 7, stress: 5, energy: 7, tags: ['study session'], note: 'Good revision day' },
  { id: '7', date: format(new Date(), 'yyyy-MM-dd'), mood: 7, stress: 5, energy: 6, tags: ['morning routine'], note: 'Starting fresh' },
];

const sampleJournals: JournalEntry[] = [
  {
    id: '1', date: '2024-12-17',
    content: 'I feel so overwhelmed with physics. No matter how much I study, I feel like I\'m not making progress. The mock results don\'t reflect my efforts.',
    emotions: ['anxiety', 'frustration', 'self-doubt'], sentiment: 'negative', triggers: ['physics', 'mock results'],
  },
  {
    id: '2', date: '2024-12-18',
    content: 'Today was actually good! I finally understood integration by parts. My study group was really helpful. Feeling a bit more hopeful.',
    emotions: ['hope', 'relief', 'motivation'], sentiment: 'positive', triggers: ['study group', 'mathematics'],
  },
  {
    id: '3', date: '2024-12-20',
    content: 'Family asked about my preparation again. I hate how they compare me with cousin. I know they mean well but it adds so much pressure.',
    emotions: ['guilt', 'anxiety', 'frustration'], sentiment: 'negative', triggers: ['family pressure', 'comparison'],
  },
];

const sampleChatMessages: ChatMessage[] = [
  { id: '1', role: 'assistant', content: "Hello! I'm MindPrep, your wellness companion. I'm here to support you through your exam journey. How are you feeling today?", timestamp: new Date().toISOString() },
];

export const useAppStore = create<AppStore>((set) => ({
  onboardingComplete: false,
  currentOnboardingStep: 0,
  examProfile: null,
  wellbeingProfile: null,
  personalGoals: null,
  currentView: 'onboarding',
  previousView: null,
  checkIns: sampleCheckIns,
  journalEntries: sampleJournals,
  copingSessions: [],
  chatMessages: sampleChatMessages,
  mockTestResults: [],
  instantSupportActive: false,
  currentMoodLog: null,
  streakCount: 7,
  lastCheckInDate: format(new Date(), 'yyyy-MM-dd'),

  setOnboardingComplete: (v) => set({ onboardingComplete: v }),
  setCurrentOnboardingStep: (step) => set({ currentOnboardingStep: step }),
  setExamProfile: (profile) => set({ examProfile: profile }),
  setWellbeingProfile: (profile) => set({ wellbeingProfile: profile }),
  setPersonalGoals: (goals) => set({ personalGoals: goals }),
  setCurrentView: (view) => set((state) => ({ currentView: view, previousView: state.currentView })),

  addCheckIn: (checkIn) =>
    set((state) => {
      const today = format(new Date(), 'yyyy-MM-dd');
      const streak = state.lastCheckInDate === format(new Date(Date.now() - 86400000), 'yyyy-MM-dd')
        ? state.streakCount + 1
        : state.streakCount;
      return {
        checkIns: [...state.checkIns, checkIn],
        lastCheckInDate: today,
        streakCount: streak,
      };
    }),

  addJournalEntry: (entry) =>
    set((state) => ({ journalEntries: [...state.journalEntries, entry] })),

  addCopingSession: (session) =>
    set((state) => ({ copingSessions: [...state.copingSessions, session] })),

  addChatMessage: (msg) =>
    set((state) => ({ chatMessages: [...state.chatMessages, msg] })),

  addMockTestResult: (result) =>
    set((state) => ({ mockTestResults: [...state.mockTestResults, result] })),

  setInstantSupportActive: (v) => set({ instantSupportActive: v }),
  setCurrentMoodLog: (log) => set({ currentMoodLog: log }),
  updateStreakCount: () => set((state) => ({ streakCount: state.streakCount + 1 })),

  clearAllData: () =>
    set({
      checkIns: [],
      journalEntries: [],
      copingSessions: [],
      chatMessages: sampleChatMessages,
      mockTestResults: [],
      streakCount: 0,
    }),
}));

export { generateId };
