'use client';

import { motion } from 'framer-motion';
import { ClimateAction } from '@/types/game';

interface ActionsPanelProps {
  actions: ClimateAction[];
  budget: number;
  onActionSelect: (action: ClimateAction) => void;
}

export default function ActionsPanel({ actions, budget, onActionSelect }: ActionsPanelProps) {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
      <h2 className="text-2xl font-bold text-green-700 mb-4">🎯 Climate Actions</h2>
      <p className="text-gray-600 mb-4">Choose an action to help the environment!</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2">
        {actions.map((action, index) => {
          const canAfford = budget >= action.cost;

          return (
            <motion.button
              key={action.id}
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={canAfford ? { scale: 1.05, y: -5 } : {}}
              whileTap={canAfford ? { scale: 0.95 } : {}}
              onClick={() => canAfford && onActionSelect(action)}
              disabled={!canAfford}
              className={`
                p-4 rounded-xl text-left transition-all border-2
                ${canAfford
                  ? 'bg-gradient-to-br from-green-50 to-blue-50 border-green-300 hover:border-green-500 cursor-pointer shadow-md hover:shadow-lg'
                  : 'bg-gray-100 border-gray-300 opacity-50 cursor-not-allowed'
                }
              `}
            >
              <div className="flex items-start justify-between mb-2">
                <span className="text-3xl">{action.icon}</span>
                <span className={`text-lg font-bold ${canAfford ? 'text-green-600' : 'text-gray-400'}`}>
                  💰 ${action.cost}
                </span>
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-1">{action.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{action.description}</p>

              <div className="flex flex-wrap gap-2">
                {Object.entries(action.effects).map(([key, value]) => {
                  if (!value) return null;
                  const isPositive = value > 0;
                  const displayValue = Math.abs(value);

                  return (
                    <span
                      key={key}
                      className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        key === 'co2Level'
                          ? 'bg-green-100 text-green-700'
                          : isPositive
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {key === 'co2Level' ? '↓' : '↑'} {displayValue}% {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                  );
                })}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
