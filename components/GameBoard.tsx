'use client';

import { useGameStore } from '@/store/gameStore';
import MetricsPanel from './MetricsPanel';
import ActionsPanel from './ActionsPanel';
import CityVisualization from './CityVisualization';
import EducationalPopup from './EducationalPopup';
import EventPopup from './EventPopup';
import GameResult from './GameResult';
import { motion } from 'framer-motion';

export default function GameBoard() {
  const {
    scenario,
    metrics,
    budget,
    currentTurn,
    performAction,
    nextTurn,
    showEducationalPopup,
    currentAction,
    closeFunFact,
    gameStatus,
    currentEvent,
    showEventPopup,
    handleEventChoice,
    closeEvent,
  } = useGameStore();

  if (!scenario) return null;

  if (gameStatus === 'won' || gameStatus === 'lost') {
    return <GameResult />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 to-green-100 p-4 md:p-8">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-6"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-2">
          {scenario.name}
        </h1>
        <p className="text-xl text-gray-700">{scenario.description}</p>
      </motion.div>

      {/* Main Game Area */}
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* Left Panel - Metrics */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <MetricsPanel
            metrics={metrics}
            budget={budget}
            turn={currentTurn}
            maxTurns={scenario.maxTurns}
          />
        </motion.div>

        {/* Middle Panel - City Visualization */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <CityVisualization metrics={metrics} background={scenario.background} />

          {/* Next Turn Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={nextTurn}
            className="w-full mt-6 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all text-xl"
          >
            Next Turn ⏭️
          </motion.button>

          {/* Goals Display */}
          <div className="mt-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
            <h3 className="font-bold text-lg text-green-700 mb-2">🎯 Mission Goals:</h3>
            <div className="space-y-1 text-sm">
              {Object.entries(scenario.targetMetrics).map(([key, value]) => {
                const current = metrics[key as keyof typeof metrics];
                const achieved =
                  key === 'co2Level' ? current <= (value || 0) : current >= (value || 0);

                return (
                  <div key={key} className="flex justify-between items-center">
                    <span className={achieved ? 'text-green-600 font-bold' : 'text-gray-600'}>
                      {achieved && '✅ '}
                      {key === 'co2Level' ? 'Reduce' : 'Reach'}{' '}
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className={achieved ? 'text-green-600 font-bold' : 'text-gray-600'}>
                      {key === 'co2Level' ? '≤' : '≥'} {value}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Panel - Actions */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <ActionsPanel
            actions={scenario.availableActions}
            budget={budget}
            onActionSelect={performAction}
          />
        </motion.div>
      </div>

      {/* Educational Popup */}
      <EducationalPopup
        show={showEducationalPopup}
        action={currentAction}
        onClose={closeFunFact}
      />

      {/* Event Popup */}
      <EventPopup
        show={showEventPopup}
        event={currentEvent}
        onChoice={handleEventChoice}
        onClose={closeEvent}
      />
    </div>
  );
}
