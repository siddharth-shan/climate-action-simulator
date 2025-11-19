export interface ClimateMetrics {
  co2Level: number; // 0-100 (lower is better)
  airQuality: number; // 0-100 (higher is better)
  biodiversity: number; // 0-100 (higher is better)
  happiness: number; // 0-100 (higher is better)
  energy: number; // 0-100 (renewable percentage)
}

export interface ClimateAction {
  id: string;
  name: string;
  description: string;
  icon: string;
  cost: number;
  effects: Partial<ClimateMetrics>;
  funFact: string;
  implemented?: boolean;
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
  currentFunFact: string | null;
}
