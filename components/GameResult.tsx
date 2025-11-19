'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';

export default function GameResult() {
  const { gameStatus, scenario, metrics, actionsHistory, resetGame } = useGameStore();

  const isWin = gameStatus === 'won';

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 to-green-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', duration: 1 }}
        className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl"
      >
        {/* Result Header */}
        <div className="text-center mb-8">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{ duration: 1, repeat: 2 }}
            className="text-9xl mb-4"
          >
            {isWin ? '🎉' : '😔'}
          </motion.div>
          <h1 className={`text-5xl font-bold mb-2 ${isWin ? 'text-green-600' : 'text-orange-600'}`}>
            {isWin ? 'Mission Accomplished!' : 'Mission Incomplete'}
          </h1>
          <p className="text-xl text-gray-700">
            {isWin
              ? '🌟 Amazing job, Climate Hero! You saved the city!'
              : '💪 Keep trying! Every small action helps our planet!'}
          </p>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 mb-6 border-2 border-green-200">
          <h2 className="text-2xl font-bold text-green-700 mb-4">📊 Final Results</h2>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(metrics).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="text-3xl mb-1">
                  {key === 'co2Level'
                    ? '💨'
                    : key === 'airQuality'
                    ? '🌬️'
                    : key === 'biodiversity'
                    ? '🦋'
                    : key === 'happiness'
                    ? '😊'
                    : '⚡'}
                </div>
                <div className="font-bold text-2xl text-green-600">{Math.round(value)}%</div>
                <div className="text-sm text-gray-600">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions Summary */}
        <div className="bg-yellow-50 rounded-2xl p-6 mb-6 border-2 border-yellow-200">
          <h2 className="text-xl font-bold text-yellow-700 mb-3">
            🎯 Actions You Took ({actionsHistory.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {actionsHistory.map((action, index) => (
              <span
                key={`${action.id}-${index}`}
                className="bg-white px-3 py-1 rounded-full text-sm font-semibold border border-yellow-300"
              >
                {action.icon} {action.name}
              </span>
            ))}
          </div>
        </div>

        {/* Encouraging Message */}
        <div className="bg-green-50 rounded-2xl p-6 mb-6 border-2 border-green-200">
          <h3 className="font-bold text-green-700 mb-2">🌍 Remember:</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✨ Every action counts in protecting our planet!</li>
            <li>🌱 Small changes today make a big difference tomorrow!</li>
            <li>💚 You can be a climate hero in real life too!</li>
          </ul>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetGame}
            className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            🏠 Back to Menu
          </motion.button>
          {!isWin && scenario && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => useGameStore.getState().startGame(scenario)}
              className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              🔄 Try Again
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
