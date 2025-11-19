import { RandomEvent, Achievement } from '@/types/game';

export const randomEvents: RandomEvent[] = [
  // DISASTERS
  {
    id: 'heatwave',
    name: '🌡️ Extreme Heatwave',
    description: 'Record temperatures strain energy grid and threaten public health!',
    icon: '🌡️',
    type: 'disaster',
    effects: {
      happiness: -15,
      economy: -10,
      airQuality: -10,
    },
    choices: [
      {
        text: 'Open cooling centers and distribute water',
        cost: 10,
        effects: { happiness: 10, economy: -5 },
      },
      {
        text: 'Emergency tree planting for shade',
        cost: 15,
        effects: { temperature: -5, biodiversity: 5, happiness: 8 },
      },
      {
        text: 'Do nothing and save budget',
        cost: 0,
        effects: { happiness: -10 },
      },
    ],
  },
  {
    id: 'flood',
    name: '🌊 Flash Flooding',
    description: 'Heavy rainfall overwhelms drainage systems, flooding neighborhoods!',
    icon: '🌊',
    type: 'disaster',
    effects: {
      economy: -15,
      happiness: -12,
      waterQuality: -8,
    },
    choices: [
      {
        text: 'Emergency green infrastructure',
        cost: 20,
        effects: { waterQuality: 10, biodiversity: 5 },
      },
      {
        text: 'Traditional drainage upgrades',
        cost: 15,
        effects: { waterQuality: 5 },
      },
    ],
  },
  {
    id: 'wildfire',
    name: '🔥 Wildfire Season',
    description: 'Drought and high temperatures trigger dangerous wildfires!',
    icon: '🔥',
    type: 'disaster',
    effects: {
      airQuality: -20,
      biodiversity: -15,
      happiness: -10,
      co2Level: 10,
    },
    choices: [
      {
        text: 'Invest in fire prevention and forests',
        cost: 25,
        effects: { biodiversity: 15, airQuality: 10 },
      },
      {
        text: 'Emergency response only',
        cost: 10,
        effects: { happiness: 5 },
      },
    ],
  },
  {
    id: 'drought',
    name: '🏜️ Severe Drought',
    description: 'Water reservoirs at historic lows, agriculture struggling!',
    icon: '🏜️',
    type: 'disaster',
    effects: {
      waterQuality: -20,
      economy: -15,
      happiness: -10,
      biodiversity: -10,
    },
    choices: [
      {
        text: 'Rainwater harvesting program',
        cost: 18,
        effects: { waterQuality: 15, economy: 5 },
      },
      {
        text: 'Water rationing only',
        cost: 0,
        effects: { happiness: -8, economy: 3 },
      },
    ],
  },
  {
    id: 'storm',
    name: '⛈️ Severe Storm',
    description: 'Category 4 storm heading for the coast with high storm surge!',
    icon: '⛈️',
    type: 'disaster',
    effects: {
      economy: -20,
      happiness: -15,
      biodiversity: -5,
    },
    choices: [
      {
        text: 'Build coastal wetlands for protection',
        cost: 30,
        effects: { biodiversity: 15, waterQuality: 10, economy: 5 },
      },
      {
        text: 'Emergency evacuation only',
        cost: 5,
        effects: { happiness: -5 },
      },
    ],
  },

  // OPPORTUNITIES
  {
    id: 'tech-breakthrough',
    name: '🔬 Technology Breakthrough!',
    description: 'Scientists announce major advance in renewable energy!',
    icon: '🔬',
    type: 'opportunity',
    effects: {
      happiness: 10,
      economy: 5,
    },
    choices: [
      {
        text: 'Invest in new technology',
        cost: 30,
        effects: { energy: 20, co2Level: -15, economy: 10 },
      },
      {
        text: 'Wait for prices to drop',
        cost: 0,
        effects: { energy: 5 },
      },
    ],
  },
  {
    id: 'international-aid',
    name: '🌍 Climate Fund Grant',
    description: 'International donors offer funding for green projects!',
    icon: '🌍',
    type: 'opportunity',
    effects: {
      happiness: 8,
    },
    choices: [
      {
        text: 'Accept and match funding',
        cost: 20,
        effects: { economy: 40, energy: 15, biodiversity: 10 },
      },
      {
        text: 'Accept without matching',
        cost: 0,
        effects: { economy: 20 },
      },
    ],
  },
  {
    id: 'youth-movement',
    name: '✊ Youth Climate Strike',
    description: 'Students demand urgent climate action from leaders!',
    icon: '✊',
    type: 'opportunity',
    effects: {
      happiness: -5,
    },
    choices: [
      {
        text: 'Partner with youth on initiatives',
        cost: 15,
        effects: { happiness: 20, co2Level: -10, economy: 5 },
      },
      {
        text: 'Make symbolic commitments',
        cost: 5,
        effects: { happiness: 5 },
      },
      {
        text: 'Ignore the movement',
        cost: 0,
        effects: { happiness: -15 },
      },
    ],
  },
  {
    id: 'business-pledge',
    name: '🏢 Corporate Climate Pledge',
    description: 'Major businesses commit to carbon neutrality!',
    icon: '🏢',
    type: 'opportunity',
    effects: {
      economy: 10,
      co2Level: -5,
    },
    choices: [
      {
        text: 'Support with incentives',
        cost: 20,
        effects: { economy: 20, co2Level: -15, energy: 10 },
      },
      {
        text: 'Just celebrate the news',
        cost: 0,
        effects: { happiness: 5 },
      },
    ],
  },
  {
    id: 'eco-tourism',
    name: '🦋 Eco-Tourism Boom',
    description: 'Your green initiatives attract sustainable tourism!',
    icon: '🦋',
    type: 'opportunity',
    effects: {
      economy: 15,
      happiness: 10,
    },
    choices: [
      {
        text: 'Invest in sustainable infrastructure',
        cost: 25,
        effects: { economy: 30, biodiversity: 15, happiness: 15 },
      },
      {
        text: 'Welcome tourists as-is',
        cost: 0,
        effects: { economy: 10, biodiversity: -5 },
      },
    ],
  },

  // CHALLENGES
  {
    id: 'fossil-lobby',
    name: '⚠️ Fossil Fuel Lobbying',
    description: 'Oil companies push back against climate policies!',
    icon: '⚠️',
    type: 'challenge',
    effects: {
      happiness: -5,
    },
    choices: [
      {
        text: 'Stand firm on climate policy',
        cost: 10,
        effects: { co2Level: -15, happiness: 10, economy: -5 },
      },
      {
        text: 'Compromise and delay',
        cost: 0,
        effects: { economy: 10, co2Level: 5, happiness: -10 },
      },
    ],
  },
  {
    id: 'budget-crisis',
    name: '💸 Budget Shortfall',
    description: 'Economic downturn threatens climate funding!',
    icon: '💸',
    type: 'challenge',
    effects: {
      economy: -15,
    },
    choices: [
      {
        text: 'Protect climate programs',
        cost: 0,
        effects: { happiness: 10, economy: -5, co2Level: -5 },
      },
      {
        text: 'Cut climate spending',
        cost: 0,
        effects: { economy: 10, happiness: -10, co2Level: 10 },
      },
    ],
  },
  {
    id: 'nimby',
    name: '🏘️ Community Opposition',
    description: 'Residents protest wind farm in their neighborhood!',
    icon: '🏘️',
    type: 'challenge',
    effects: {
      happiness: -10,
    },
    choices: [
      {
        text: 'Community engagement and benefits',
        cost: 15,
        effects: { happiness: 15, energy: 10 },
      },
      {
        text: 'Cancel the project',
        cost: 0,
        effects: { happiness: 5, energy: -10 },
      },
    ],
  },
  {
    id: 'misinformation',
    name: '📰 Climate Misinformation',
    description: 'False claims about climate science spread online!',
    icon: '📰',
    type: 'challenge',
    effects: {
      happiness: -8,
    },
    choices: [
      {
        text: 'Launch education campaign',
        cost: 12,
        effects: { happiness: 15, co2Level: -8 },
      },
      {
        text: 'Ignore and focus on action',
        cost: 0,
        effects: { happiness: -5 },
      },
    ],
  },
];

export const achievements: Achievement[] = [
  {
    id: 'first-action',
    name: '🌱 First Step',
    description: 'Take your first climate action',
    icon: '🌱',
    unlocked: false,
    condition: (state) => state.actionsHistory.length >= 1,
  },
  {
    id: 'clean-energy',
    name: '⚡ Renewable Revolution',
    description: 'Reach 50% clean energy',
    icon: '⚡',
    unlocked: false,
    condition: (state) => state.metrics.energy >= 50,
  },
  {
    id: 'clean-energy-100',
    name: '🌟 100% Renewable!',
    description: 'Achieve 100% clean energy',
    icon: '🌟',
    unlocked: false,
    condition: (state) => state.metrics.energy >= 100,
  },
  {
    id: 'co2-reduction',
    name: '💨 Air Breather',
    description: 'Reduce CO₂ pollution below 30%',
    icon: '💨',
    unlocked: false,
    condition: (state) => state.metrics.co2Level <= 30,
  },
  {
    id: 'biodiversity-hero',
    name: '🦋 Biodiversity Champion',
    description: 'Achieve 70% biodiversity score',
    icon: '🦋',
    unlocked: false,
    condition: (state) => state.metrics.biodiversity >= 70,
  },
  {
    id: 'happy-citizens',
    name: '😄 Community Leader',
    description: 'Maintain 80% happiness',
    icon: '😄',
    unlocked: false,
    condition: (state) => state.metrics.happiness >= 80,
  },
  {
    id: 'balanced-budget',
    name: '💰 Financial Wizard',
    description: 'Win while keeping budget above $20',
    icon: '💰',
    unlocked: false,
    condition: (state) => state.gameStatus === 'won' && state.budget >= 20,
  },
  {
    id: 'perfect-balance',
    name: '⚖️ Perfect Balance',
    description: 'Score above 70 in all metrics',
    icon: '⚖️',
    unlocked: false,
    condition: (state) =>
      state.metrics.airQuality >= 70 &&
      state.metrics.biodiversity >= 70 &&
      state.metrics.happiness >= 70 &&
      state.metrics.energy >= 70 &&
      state.metrics.economy >= 70 &&
      state.metrics.waterQuality >= 70,
  },
  {
    id: 'researcher',
    name: '🔬 Innovator',
    description: 'Reach research level 3',
    icon: '🔬',
    unlocked: false,
    condition: (state) => state.researchLevel >= 3,
  },
  {
    id: 'action-master',
    name: '🎯 Climate Master',
    description: 'Implement 15+ climate actions',
    icon: '🎯',
    unlocked: false,
    condition: (state) => state.actionsHistory.length >= 15,
  },
  {
    id: 'speed-run',
    name: '⚡ Speed Runner',
    description: 'Win in 5 turns or less',
    icon: '⚡',
    unlocked: false,
    condition: (state) => state.gameStatus === 'won' && state.currentTurn <= 5,
  },
  {
    id: 'hard-mode',
    name: '🏆 Climate Hero',
    description: 'Complete Green Island scenario',
    icon: '🏆',
    unlocked: false,
    condition: (state) => state.gameStatus === 'won' && state.scenario?.id === 'green-island',
  },
  {
    id: 'resilient',
    name: '💪 Resilient Leader',
    description: 'Overcome 5 disaster events',
    icon: '💪',
    unlocked: false,
    condition: (state) =>
      state.newsHistory.filter((n) => n.title.includes('disaster') || n.title.includes('overcome')).length >= 5,
  },
  {
    id: 'educator',
    name: '📚 Knowledge Sharer',
    description: 'Read 10 educational popups',
    icon: '📚',
    unlocked: false,
    condition: (state) => state.actionsHistory.length >= 10,
  },
];
