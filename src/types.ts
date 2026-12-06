export type ScreenView =
  | 'login'
  | 'main_menu'
  | 'diversao'
  | 'calculadora'
  | 'recompensas'
  | 'atendimento'
  | 'ranking'
  // Calculadora Sub-screens
  | 'uso_energia'
  | 'monitoramento'
  // Diversão Sub-screens
  | 'competicao'
  | 'quizz'
  | 'videos'
  | 'games'
  // Recompensas Sub-screens
  | 'coletar_recompensa'
  | 'sorteios_eventos'
  // Atendimento Sub-screens
  | 'suporte'
  | 'chatbot'
  | 'feedbacks';

export interface UserProfile {
  name: string;
  email: string;
  isLoggedIn: boolean;
  ecoPoints: number;
  kwhSavedThisMonth: number;
  co2SavedKg: number;
  rankPosition: number;
  unlockedBadges: string[];
}

export interface RankItem {
  rank: number;
  name: string;
  ecoPoints: number;
  kwhSaved: number;
  city: string;
  badge?: 'gold' | 'silver' | 'bronze';
  isCurrentUser?: boolean;
}

export interface Appliance {
  id: string;
  name: string;
  defaultWatts: number;
  customWatts?: number;
  hoursPerDay: number;
  daysPerMonth: number;
  quantity: number;
  category: 'refrigeracao' | 'climatizacao' | 'iluminacao' | 'cozinha' | 'eletronicos' | 'banho';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
}

export interface RewardItem {
  id: string;
  title: string;
  discountValue: string;
  partnerName: string;
  costPoints: number;
  description: string;
  iconName: string;
  claimed: boolean;
}

export interface EcoChallenge {
  id: string;
  title: string;
  description: string;
  rewardPoints: number;
  daysRemaining: number;
  progressPercent: number;
  completed: boolean;
}
