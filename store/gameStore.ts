import { create } from 'zustand';
import { GameState, ClimateAction, GameScenario, ClimateMetrics } from '@/types/game';

interface GameStore extends GameState {
  startGame: (scenario: GameScenario) => void;
  performAction: (action: ClimateAction) => void;
  nextTurn: () => void;
  resetGame: () => void;
  closeFunFact: () => void;
  checkWinCondition: () => void;
}

const initialState: GameState = {
  scenario: null,
  currentTurn: 0,
  metrics: {
    co2Level: 0,
    airQuality: 0,
    biodiversity: 0,
    happiness: 0,
    energy: 0,
  },
  budget: 0,
  actionsHistory: [],
  gameStatus: 'menu',
  showEducationalPopup: false,
  currentFunFact: null,
};

export const useGameStore = create<GameStore>((set, get) => ({
  ...initialState,

  startGame: (scenario: GameScenario) => {
    set({
      scenario,
      currentTurn: 1,
      metrics: { ...scenario.initialMetrics },
      budget: scenario.budget,
      actionsHistory: [],
      gameStatus: 'playing',
      showEducationalPopup: false,
      currentFunFact: null,
    });
  },

  performAction: (action: ClimateAction) => {
    const state = get();
    if (state.budget < action.cost || state.gameStatus !== 'playing') return;

    const newMetrics: ClimateMetrics = { ...state.metrics };

    // Apply action effects
    Object.entries(action.effects).forEach(([key, value]) => {
      const metricKey = key as keyof ClimateMetrics;
      newMetrics[metricKey] = Math.max(0, Math.min(100, newMetrics[metricKey] + (value || 0)));
    });

    set({
      metrics: newMetrics,
      budget: state.budget - action.cost,
      actionsHistory: [...state.actionsHistory, action],
      showEducationalPopup: true,
      currentFunFact: action.funFact,
    });
  },

  nextTurn: () => {
    const state = get();
    if (!state.scenario) return;

    const newTurn = state.currentTurn + 1;

    if (newTurn > state.scenario.maxTurns) {
      get().checkWinCondition();
      return;
    }

    set({ currentTurn: newTurn });
    get().checkWinCondition();
  },

  checkWinCondition: () => {
    const state = get();
    if (!state.scenario || state.gameStatus !== 'playing') return;

    const { targetMetrics } = state.scenario;
    const { metrics, currentTurn, scenario } = state;

    // Check if all targets are met
    const targetsAchieved = Object.entries(targetMetrics).every(([key, targetValue]) => {
      const metricKey = key as keyof ClimateMetrics;
      const currentValue = metrics[metricKey];

      // For co2Level, we want it to be lower than or equal to target
      if (metricKey === 'co2Level') {
        return currentValue <= (targetValue || 0);
      }
      // For other metrics, we want them to be higher than or equal to target
      return currentValue >= (targetValue || 0);
    });

    if (targetsAchieved) {
      set({ gameStatus: 'won' });
    } else if (currentTurn >= scenario.maxTurns) {
      set({ gameStatus: 'lost' });
    }
  },

  closeFunFact: () => {
    set({ showEducationalPopup: false, currentFunFact: null });
  },

  resetGame: () => {
    set({ ...initialState });
  },
}));
