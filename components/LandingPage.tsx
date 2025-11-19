'use client';

import { motion } from 'framer-motion';
import { scenarios } from '@/data/scenarios';
import { useGameStore } from '@/store/gameStore';
import { GameScenario } from '@/types/game';

export default function LandingPage() {
  const startGame = useGameStore((state) => state.startGame);

  const handleStartGame = (scenario: GameScenario) => {
    startGame(scenario);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-blue-300 to-green-200 flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Animated clouds */}
      <div className="absolute top-10 left-10 text-6xl animate-float opacity-80">☁️</div>
      <div className="absolute top-20 right-20 text-5xl animate-float opacity-70" style={{ animationDelay: '1s' }}>☁️</div>
      <div className="absolute top-40 left-1/3 text-4xl animate-float opacity-60" style={{ animationDelay: '2s' }}>☁️</div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', duration: 1 }}
        className="text-center mb-8 z-10"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg mb-4">
          🌍 Climate Action Simulator
        </h1>
        <p className="text-xl md:text-2xl text-white drop-shadow-md max-w-2xl mx-auto">
          Become a Climate Hero! Save cities, protect nature, and learn how to fight climate change!
        </p>
      </motion.div>

      {/* Educational Content */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 max-w-4xl mb-8 shadow-2xl z-10"
      >
        <h2 className="text-3xl font-bold text-green-700 mb-4 text-center">
          🎮 How to Play
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="text-center">
            <div className="text-5xl mb-2">🎯</div>
            <h3 className="font-bold text-lg text-green-600 mb-2">Choose Your Mission</h3>
            <p className="text-gray-700">Pick a city that needs your help!</p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-2">⚡</div>
            <h3 className="font-bold text-lg text-green-600 mb-2">Take Action</h3>
            <p className="text-gray-700">Build solar panels, plant trees, and more!</p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-2">🏆</div>
            <h3 className="font-bold text-lg text-green-600 mb-2">Save the Planet</h3>
            <p className="text-gray-700">Meet your goals and win!</p>
          </div>
        </div>

        <div className="bg-green-50 rounded-2xl p-6 border-2 border-green-200">
          <h3 className="text-xl font-bold text-green-700 mb-3">💡 Did You Know?</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-xl mr-2">🌳</span>
              <span>Trees are amazing! They clean our air and give us oxygen to breathe.</span>
            </li>
            <li className="flex items-start">
              <span className="text-xl mr-2">☀️</span>
              <span>Solar power comes from the sun - it's clean, renewable, and unlimited!</span>
            </li>
            <li className="flex items-start">
              <span className="text-xl mr-2">🚴</span>
              <span>Biking and walking are great for you AND the planet!</span>
            </li>
          </ul>
        </div>
      </motion.div>

      {/* Scenario Selection */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="z-10 w-full max-w-5xl"
      >
        <h2 className="text-3xl font-bold text-white text-center mb-6 drop-shadow-lg">
          🗺️ Choose Your Adventure
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {scenarios.map((scenario, index) => (
            <motion.button
              key={scenario.id}
              whileHover={{ scale: 1.05, rotate: 1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              onClick={() => handleStartGame(scenario)}
              className={`bg-gradient-to-br ${scenario.background} rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all border-4 border-white text-left relative overflow-hidden`}
            >
              <div className="absolute top-2 right-2 text-xs font-bold px-3 py-1 rounded-full bg-white/80">
                {scenario.difficulty.toUpperCase()}
              </div>
              <h3 className="text-2xl font-bold mb-2">{scenario.name}</h3>
              <p className="text-gray-700 mb-4">{scenario.description}</p>
              <div className="space-y-1 text-sm">
                <div className="flex items-center">
                  <span className="mr-2">⏱️</span>
                  <span>{scenario.maxTurns} turns</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-2">💰</span>
                  <span>${scenario.budget} budget</span>
                </div>
              </div>
              <div className="mt-4 bg-white/50 rounded-lg p-2 text-center font-bold text-green-700">
                Start Mission! 🚀
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Floating elements */}
      <div className="absolute bottom-10 left-10 text-4xl animate-float" style={{ animationDelay: '0.5s' }}>🌻</div>
      <div className="absolute bottom-20 right-10 text-4xl animate-float" style={{ animationDelay: '1.5s' }}>🦋</div>
      <div className="absolute bottom-40 right-1/4 text-3xl animate-float" style={{ animationDelay: '0.8s' }}>🌈</div>
    </div>
  );
}
