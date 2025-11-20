'use client';

import { motion } from 'framer-motion';
import { Achievement } from '@/types/game';

interface AchievementsPanelProps {
  achievements: Achievement[];
}

export default function AchievementsPanel({ achievements }: AchievementsPanelProps) {
  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalCount = achievements.length;
  const progress = (unlockedCount / totalCount) * 100;

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          🏆 Achievements
        </h3>
        <div className="text-right">
          <div className="text-2xl font-bold text-green-600">
            {unlockedCount}/{totalCount}
          </div>
          <div className="text-xs text-gray-500">Unlocked</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1 }}
            className="h-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-full"
          />
        </div>
        <p className="text-xs text-center mt-1 text-gray-600">{Math.round(progress)}% Complete</p>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-80 overflow-y-auto pr-2">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`
              relative p-4 rounded-xl text-center transition-all
              ${
                achievement.unlocked
                  ? 'bg-gradient-to-br from-yellow-100 to-orange-100 border-2 border-yellow-400 shadow-lg'
                  : 'bg-gray-100 border-2 border-gray-300 opacity-50'
              }
            `}
          >
            {achievement.unlocked && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold"
              >
                ✓
              </motion.div>
            )}
            <div className={`text-4xl mb-2 ${achievement.unlocked ? 'animate-pulse-slow' : 'grayscale'}`}>
              {achievement.icon}
            </div>
            <h4 className={`font-bold text-sm mb-1 ${achievement.unlocked ? 'text-gray-800' : 'text-gray-500'}`}>
              {achievement.name}
            </h4>
            <p className={`text-xs ${achievement.unlocked ? 'text-gray-600' : 'text-gray-400'}`}>
              {achievement.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
