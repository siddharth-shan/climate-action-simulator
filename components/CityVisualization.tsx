'use client';

import { motion } from 'framer-motion';
import { ClimateMetrics } from '@/types/game';
import { useEffect, useState } from 'react';

interface CityVisualizationProps {
  metrics: ClimateMetrics;
  background: string;
}

export default function CityVisualization({ metrics, background }: CityVisualizationProps) {
  const [weather, setWeather] = useState<'sunny' | 'cloudy' | 'smoggy'>('sunny');

  useEffect(() => {
    if (metrics.co2Level > 60) setWeather('smoggy');
    else if (metrics.airQuality < 50) setWeather('cloudy');
    else setWeather('sunny');
  }, [metrics]);

  const getTreeCount = () => Math.floor(metrics.biodiversity / 15);
  const getBirdCount = () => Math.floor(metrics.biodiversity / 25);
  const getSolarPanelCount = () => Math.floor(metrics.energy / 20);
  const getWindTurbineCount = () => Math.floor(metrics.energy / 30);

  return (
    <div className={`relative bg-gradient-to-b ${background} rounded-2xl p-8 overflow-hidden min-h-[400px] shadow-xl`}>
      {/* Sky */}
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-sky-300 to-transparent">
        {/* Sun or Smog */}
        {weather === 'sunny' && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-8 right-12 text-6xl"
          >
            ☀️
          </motion.div>
        )}
        {weather === 'smoggy' && (
          <div className="absolute top-0 left-0 right-0 h-full bg-gray-400/40">
            <div className="absolute top-8 right-12 text-6xl opacity-30">☀️</div>
          </div>
        )}

        {/* Clouds */}
        <motion.div
          animate={{ x: [0, 100, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-16 left-10 text-4xl opacity-70"
        >
          ☁️
        </motion.div>
        <motion.div
          animate={{ x: [0, -80, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-24 right-20 text-5xl opacity-60"
        >
          ☁️
        </motion.div>

        {/* Birds */}
        {[...Array(getBirdCount())].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              x: [0, 150, 0],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            className="absolute text-2xl"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 20}%`,
            }}
          >
            🐦
          </motion.div>
        ))}
      </div>

      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-green-600 to-transparent">
        {/* Trees */}
        <div className="absolute bottom-16 left-0 right-0 flex justify-around items-end px-4">
          {[...Array(getTreeCount())].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-5xl"
            >
              🌳
            </motion.div>
          ))}
        </div>

        {/* Buildings with solar panels */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4 px-4">
          <div className="text-6xl">🏢</div>
          {getSolarPanelCount() > 0 && (
            <div className="relative">
              <div className="text-6xl">🏠</div>
              <div className="absolute -top-2 right-0 text-3xl">☀️</div>
            </div>
          )}
          <div className="text-6xl">🏢</div>
          {getSolarPanelCount() > 1 && (
            <div className="relative">
              <div className="text-6xl">🏠</div>
              <div className="absolute -top-2 right-0 text-3xl">☀️</div>
            </div>
          )}
        </div>

        {/* Wind turbines */}
        <div className="absolute bottom-32 right-8 flex gap-6">
          {[...Array(getWindTurbineCount())].map((_, i) => (
            <motion.div
              key={i}
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="text-5xl"
            >
              💨
            </motion.div>
          ))}
        </div>

        {/* Ground decoration */}
        <div className="absolute bottom-2 left-0 right-0">
          <motion.div
            animate={{ x: [0, 20, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-block text-3xl ml-8"
          >
            🌻
          </motion.div>
          <motion.div
            animate={{ x: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="inline-block text-3xl ml-12"
          >
            🦋
          </motion.div>
        </div>
      </div>

      {/* Happiness indicator */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
        <span className="text-2xl mr-2">
          {metrics.happiness > 70 ? '😄' : metrics.happiness > 40 ? '😊' : '😐'}
        </span>
        <span className="font-bold text-green-700">Happiness: {Math.round(metrics.happiness)}%</span>
      </div>
    </div>
  );
}
