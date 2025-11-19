'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ClimateAction } from '@/types/game';
import { useState } from 'react';

interface EducationalPopupProps {
  show: boolean;
  action: ClimateAction | null;
  onClose: () => void;
}

export default function EducationalPopup({ show, action, onClose }: EducationalPopupProps) {
  const [activeTab, setActiveTab] = useState<'funfact' | 'science' | 'example' | 'impact'>('funfact');

  if (!action) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, y: 50 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="bg-white rounded-3xl p-8 max-w-3xl w-full shadow-2xl border-4 border-green-400"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="text-center mb-6">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ duration: 0.8, repeat: 2 }}
                className="text-6xl mb-3"
              >
                {action.icon}
              </motion.div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">{action.name}</h3>
              <p className="text-gray-600">{action.description}</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto">
              {[
                { key: 'funfact', label: '💡 Fun Fact', icon: '💡' },
                { key: 'science', label: '🔬 Science', icon: '🔬' },
                { key: 'example', label: '🌍 Real World', icon: '🌍' },
                { key: 'impact', label: '📊 Impact', icon: '📊' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all ${
                    activeTab === tab.key
                      ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg scale-105'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span className="hidden md:inline">{tab.label}</span>
                  <span className="md:hidden text-2xl">{tab.icon}</span>
                </button>
              ))}
            </div>

            {/* Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="min-h-[200px]"
            >
              {activeTab === 'funfact' && (
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-200">
                  <div className="flex items-start gap-3">
                    <span className="text-4xl">💡</span>
                    <p className="text-lg text-gray-800 leading-relaxed flex-1">{action.funFact}</p>
                  </div>
                </div>
              )}

              {activeTab === 'science' && (
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-200">
                  <div className="flex items-start gap-3">
                    <span className="text-4xl">🔬</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-blue-700 mb-2 text-lg">The Science Behind It</h4>
                      <p className="text-gray-800 leading-relaxed">{action.educationalContent.science}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'example' && (
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
                  <div className="flex items-start gap-3">
                    <span className="text-4xl">🌍</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-green-700 mb-2 text-lg">Real-World Examples</h4>
                      <p className="text-gray-800 leading-relaxed">{action.educationalContent.realWorldExample}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'impact' && (
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
                  <div className="flex items-start gap-3">
                    <span className="text-4xl">📊</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-purple-700 mb-2 text-lg">Measurable Impact</h4>
                      <p className="text-gray-800 leading-relaxed mb-4">{action.educationalContent.impact}</p>

                      {/* Visual Effects */}
                      <div className="bg-white rounded-xl p-4 border border-purple-200">
                        <h5 className="font-semibold text-sm text-gray-700 mb-3">Effects on Your City:</h5>
                        <div className="grid grid-cols-2 gap-2">
                          {Object.entries(action.effects).map(([key, value]) => (
                            <div
                              key={key}
                              className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                                (value || 0) > 0 ? 'bg-green-100' : 'bg-orange-100'
                              }`}
                            >
                              <span className="text-xl">{(value || 0) > 0 ? '📈' : '📉'}</span>
                              <div>
                                <div className="text-xs text-gray-600">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                                <div className={`font-bold ${(value || 0) > 0 ? 'text-green-700' : 'text-orange-700'}`}>
                                  {(value || 0) > 0 ? '+' : ''}
                                  {value}%
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="w-full mt-6 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Got it! Let's save the planet! 🌍
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
