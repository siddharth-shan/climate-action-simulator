import { create } from 'zustand';
import { GameState, ClimateAction, GameScenario, ClimateMetrics, RandomEvent, NewsItem } from '@/types/game';
import { achievements as initialAchievements, randomEvents } from '@/data/events';

interface GameStore extends GameState {
  startGame: (scenario: GameScenario) => void;
  performAction: (action: ClimateAction) => void;
  nextTurn: () => void;
  resetGame: () => void;
  closeFunFact: () => void;
  closeEvent: () => void;
  handleEventChoice: (choiceIndex: number) => void;
  checkWinCondition: () => void;
  checkAchievements: () => void;
  toggleStatsPanel: () => void;
  addResearchPoints: (points: number) => void;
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
    economy: 0,
    waterQuality: 0,
    temperature: 0,
  },
  budget: 0,
  actionsHistory: [],
  gameStatus: 'menu',
  showEducationalPopup: false,
  currentAction: null,
  researchPoints: 0,
  researchLevel: 0,
  achievements: initialAchievements,
  newsHistory: [],
  currentEvent: null,
  showEventPopup: false,
  metricsHistory: [],
  showStatsPanel: false,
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
      currentAction: null,
      researchPoints: 0,
      researchLevel: 0,
      achievements: initialAchievements.map((a) => ({ ...a, unlocked: false })),
      newsHistory: [
        {
          turn: 1,
          title: `Welcome to ${scenario.name}!`,
          description: scenario.description,
          type: 'neutral' as const,
        },
      ],
      currentEvent: null,
      showEventPopup: false,
      metricsHistory: [{ ...scenario.initialMetrics }],
      showStatsPanel: false,
    });
  },

  performAction: (action: ClimateAction) => {
    const state = get();
    if (state.budget < action.cost || state.gameStatus !== 'playing') return;

    // Check if research level is sufficient
    if (action.researchLevel > state.researchLevel) {
      return;
    }

    const newMetrics: ClimateMetrics = { ...state.metrics };

    // Apply action effects
    Object.entries(action.effects).forEach(([key, value]) => {
      const metricKey = key as keyof ClimateMetrics;
      newMetrics[metricKey] = Math.max(0, Math.min(100, newMetrics[metricKey] + (value || 0)));
    });

    // Award research points based on action cost and impact
    const researchPointsGained = Math.floor(action.cost / 10) + (action.category === 'innovation' ? 2 : 0);
    const newResearchPoints = state.researchPoints + researchPointsGained;
    const newResearchLevel = Math.min(3, Math.floor(newResearchPoints / 20));

    // Create news item
    const newsItem: NewsItem = {
      turn: state.currentTurn,
      title: `${action.name} Implemented!`,
      description: `${action.description} - This action improves ${Object.keys(action.effects)
        .filter((k) => (action.effects[k as keyof ClimateMetrics] || 0) > 0)
        .join(', ')
        .replace(/([A-Z])/g, ' $1')
        .toLowerCase()}.`,
      type: 'positive' as const,
    };

    set({
      metrics: newMetrics,
      budget: state.budget - action.cost,
      actionsHistory: [...state.actionsHistory, action],
      showEducationalPopup: true,
      currentAction: action,
      researchPoints: newResearchPoints,
      researchLevel: newResearchLevel,
      newsHistory: [...state.newsHistory, newsItem],
    });

    // Check achievements after action
    setTimeout(() => get().checkAchievements(), 100);
  },

  nextTurn: () => {
    const state = get();
    if (!state.scenario) return;

    const newTurn = state.currentTurn + 1;

    // Save current metrics to history
    const newMetricsHistory = [...state.metricsHistory, { ...state.metrics }];

    // Apply maintenance costs
    let maintenanceCost = 0;
    state.actionsHistory.forEach((action) => {
      if (action.maintenanceCost) {
        maintenanceCost += action.maintenanceCost;
      }
    });

    const newBudget = state.budget - maintenanceCost;

    // 30% chance of random event
    let newEvent: RandomEvent | null = null;
    let newShowEventPopup = false;
    if (Math.random() < 0.3) {
      newEvent = randomEvents[Math.floor(Math.random() * randomEvents.length)];
      newShowEventPopup = true;
    }

    if (newTurn > state.scenario.maxTurns) {
      get().checkWinCondition();
      return;
    }

    set({
      currentTurn: newTurn,
      budget: Math.max(0, newBudget),
      metricsHistory: newMetricsHistory,
      currentEvent: newEvent,
      showEventPopup: newShowEventPopup,
    });

    // Apply event effects if any
    if (newEvent) {
      const newMetrics = { ...state.metrics };
      Object.entries(newEvent.effects).forEach(([key, value]) => {
        const metricKey = key as keyof ClimateMetrics;
        newMetrics[metricKey] = Math.max(0, Math.min(100, newMetrics[metricKey] + (value || 0)));
      });

      const eventNews: NewsItem = {
        turn: newTurn,
        title: newEvent.name,
        description: newEvent.description,
        type: newEvent.type === 'disaster' ? 'negative' : newEvent.type === 'opportunity' ? 'positive' : 'neutral',
      };

      set({
        metrics: newMetrics,
        newsHistory: [...state.newsHistory, eventNews],
      });
    }

    get().checkWinCondition();
    get().checkAchievements();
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

      // For co2Level and temperature, we want them to be lower than or equal to target
      if (metricKey === 'co2Level' || metricKey === 'temperature') {
        return currentValue <= (targetValue || 0);
      }
      // For other metrics, we want them to be higher than or equal to target
      return currentValue >= (targetValue || 0);
    });

    if (targetsAchieved) {
      set({ gameStatus: 'won' });
      get().checkAchievements();
    } else if (currentTurn >= scenario.maxTurns) {
      set({ gameStatus: 'lost' });
    }
  },

  checkAchievements: () => {
    const state = get();
    const updatedAchievements = state.achievements.map((achievement) => {
      if (!achievement.unlocked && achievement.condition(state)) {
        // Achievement unlocked!
        const newsItem: NewsItem = {
          turn: state.currentTurn,
          title: `🏆 Achievement Unlocked: ${achievement.name}`,
          description: achievement.description,
          type: 'positive',
        };

        set({
          newsHistory: [...state.newsHistory, newsItem],
        });

        return { ...achievement, unlocked: true };
      }
      return achievement;
    });

    set({ achievements: updatedAchievements });
  },

  closeFunFact: () => {
    set({ showEducationalPopup: false, currentAction: null });
  },

  closeEvent: () => {
    set({ showEventPopup: false });
  },

  handleEventChoice: (choiceIndex: number) => {
    const state = get();
    if (!state.currentEvent || !state.currentEvent.choices) return;

    const choice = state.currentEvent.choices[choiceIndex];
    const newBudget = Math.max(0, state.budget - choice.cost);
    const newMetrics = { ...state.metrics };

    // Apply choice effects
    Object.entries(choice.effects).forEach(([key, value]) => {
      const metricKey = key as keyof ClimateMetrics;
      newMetrics[metricKey] = Math.max(0, Math.min(100, newMetrics[metricKey] + (value || 0)));
    });

    const newsItem: NewsItem = {
      turn: state.currentTurn,
      title: `Decision: ${choice.text}`,
      description: `You chose to ${choice.text.toLowerCase()} in response to ${state.currentEvent.name}`,
      type: 'neutral',
    };

    set({
      metrics: newMetrics,
      budget: newBudget,
      showEventPopup: false,
      newsHistory: [...state.newsHistory, newsItem],
    });
  },

  toggleStatsPanel: () => {
    set({ showStatsPanel: !get().showStatsPanel });
  },

  addResearchPoints: (points: number) => {
    const state = get();
    const newResearchPoints = state.researchPoints + points;
    const newResearchLevel = Math.min(3, Math.floor(newResearchPoints / 20));
    set({ researchPoints: newResearchPoints, researchLevel: newResearchLevel });
  },

  resetGame: () => {
    set({ ...initialState, achievements: initialAchievements });
  },
}));
