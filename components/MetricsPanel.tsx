'use client';

import { motion } from 'framer-motion';
import { ClimateMetrics } from '@/types/game';

interface MetricsPanelProps {
  metrics: ClimateMetrics;
  budget: number;
  turn: number;
  maxTurns: number;
}

export default function MetricsPanel({ metrics, budget, turn, maxTurns }: MetricsPanelProps) {
  const getMetricColor = (value: number, inverse: boolean = false) => {
    if (inverse) {
      if (value > 66) return 'bg-red-500';
      if (value > 33) return 'bg-yellow-500';
      return 'bg-green-500';
    }
    if (value > 66) return 'bg-green-500';
    if (value > 33) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getMetricEmoji = (key: string) => {
    const emojis: { [key: string]: string } = {
      co2Level: '💨',
      airQuality: '🌬️',
      biodiversity: '🦋',
      happiness: '😊',
      energy: '⚡',
    };
    return emojis[key] || '📊';
  };

  const getMetricLabel = (key: string) => {
    const labels: { [key: string]: string } = {
      co2Level: 'CO₂ Pollution',
      airQuality: 'Air Quality',
      biodiversity: 'Biodiversity',
      happiness: 'Happiness',
      energy: 'Clean Energy',
    };
    return labels[key] || key;
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-green-700">Climate Dashboard</h2>
          <p className="text-gray-600">Turn {turn} of {maxTurns}</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-green-600">💰 ${budget}</div>
          <p className="text-sm text-gray-600">Budget</p>
        </div>
      </div>

      <div className="space-y-4">
        {Object.entries(metrics).map(([key, value]) => (
          <motion.div
            key={key}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="space-y-2"
          >
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-700 flex items-center gap-2">
                <span className="text-xl">{getMetricEmoji(key)}</span>
                {getMetricLabel(key)}
              </span>
              <span className="font-bold text-lg">{Math.round(value)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${value}%` }}
                transition={{ duration: 0.5 }}
                className={`h-full rounded-full ${getMetricColor(value, key === 'co2Level')}`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
        <p className="text-sm text-center text-gray-700">
          <span className="font-bold">💡 Tip:</span> Lower CO₂ is better! Higher numbers are better for everything else!
        </p>
      </div>
    </div>
  );
}
