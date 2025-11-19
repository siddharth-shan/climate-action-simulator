export interface ClimateMetrics {
  co2Level: number; // 0-100 (lower is better)
  airQuality: number; // 0-100 (higher is better)
  biodiversity: number; // 0-100 (higher is better)
  happiness: number; // 0-100 (higher is better)
  energy: number; // 0-100 (renewable percentage)
  economy: number; // 0-100 (economic health)
  waterQuality: number; // 0-100 (water resources)
  temperature: number; // 0-100 (local temperature regulation)
}

export type ActionCategory = 'energy' | 'transport' | 'nature' | 'waste' | 'adaptation' | 'policy' | 'innovation' | 'agriculture';

export interface ClimateAction {
  id: string;
  name: string;
  description: string;
  icon: string;
  cost: number;
  effects: Partial<ClimateMetrics>;
  funFact: string;
  category: ActionCategory;
  researchLevel: number; // 0 = unlocked from start, 1-3 = requires research
  educationalContent: {
    science: string;
    realWorldExample: string;
    impact: string;
  };
  implemented?: boolean;
  maintenanceCost?: number; // Per turn cost
  multiTurnEffect?: boolean; // Effects last multiple turns
}

export interface RandomEvent {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: 'disaster' | 'opportunity' | 'challenge';
  effects: Partial<ClimateMetrics>;
  choices?: {
    text: string;
    cost: number;
    effects: Partial<ClimateMetrics>;
  }[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  condition: (state: GameState) => boolean;
}

export interface NewsItem {
  turn: number;
  title: string;
  description: string;
  type: 'positive' | 'negative' | 'neutral';
}

export interface GameScenario {
  id: string;
  name: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  initialMetrics: ClimateMetrics;
  targetMetrics: Partial<ClimateMetrics>;
  maxTurns: number;
  budget: number;
  availableActions: ClimateAction[];
  background: string;
}

export interface GameState {
  scenario: GameScenario | null;
  currentTurn: number;
  metrics: ClimateMetrics;
  budget: number;
  actionsHistory: ClimateAction[];
  gameStatus: 'menu' | 'playing' | 'won' | 'lost';
  showEducationalPopup: boolean;
  currentAction: ClimateAction | null;
  researchPoints: number;
  researchLevel: number; // 0-3
  achievements: Achievement[];
  newsHistory: NewsItem[];
  currentEvent: RandomEvent | null;
  showEventPopup: boolean;
  metricsHistory: ClimateMetrics[]; // Track metrics over time for charts
  showStatsPanel: boolean;
}
