'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { RandomEvent } from '@/types/game';

interface EventPopupProps {
  show: boolean;
  event: RandomEvent | null;
  onChoice: (choiceIndex: number) => void;
  onClose: () => void;
}

export default function EventPopup({ show, event, onChoice, onClose }: EventPopupProps) {
  if (!event) return null;

  const getEventColor = () => {
    switch (event.type) {
      case 'disaster':
        return 'from-red-500 to-orange-500';
      case 'opportunity':
        return 'from-green-500 to-emerald-500';
      case 'challenge':
        return 'from-yellow-500 to-amber-500';
      default:
        return 'from-blue-500 to-cyan-500';
    }
  };

  const getEventBorderColor = () => {
    switch (event.type) {
      case 'disaster':
        return 'border-red-400';
      case 'opportunity':
        return 'border-green-400';
      case 'challenge':
        return 'border-yellow-400';
      default:
        return 'border-blue-400';
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4"
          onClick={event.choices ? undefined : onClose}
        >
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 10 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className={`bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl border-4 ${getEventBorderColor()}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="text-center mb-6">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: event.type === 'disaster' ? [0, -5, 5, 0] : [0, 5, -5, 0],
                }}
                transition={{ duration: 0.8, repeat: 2 }}
                className="text-7xl mb-4"
              >
                {event.icon}
              </motion.div>
              <div className={`inline-block px-4 py-2 rounded-full text-white font-bold mb-2 bg-gradient-to-r ${getEventColor()}`}>
                {event.type.toUpperCase()}
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mt-2">{event.name}</h3>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-700 mb-6 leading-relaxed text-center bg-gray-50 p-4 rounded-xl">
              {event.description}
            </p>

            {/* Effects Preview */}
            {Object.keys(event.effects).length > 0 && (
              <div className="mb-6 p-4 bg-red-50 rounded-xl border-2 border-red-200">
                <h4 className="font-bold text-red-700 mb-2">⚠️ Immediate Effects:</h4>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(event.effects).map(([key, value]) => (
                    <span
                      key={key}
                      className={`text-sm px-3 py-1 rounded-full font-semibold ${
                        (value || 0) < 0 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {(value || 0) > 0 ? '+' : ''}
                      {value}% {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Choices or Close Button */}
            {event.choices && event.choices.length > 0 ? (
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800 mb-3">How will you respond?</h4>
                {event.choices.map((choice, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onChoice(index)}
                    className="w-full bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-200 hover:border-blue-400 rounded-xl p-4 text-left transition-all shadow-md hover:shadow-lg"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-gray-800">{choice.text}</span>
                      <span className="text-blue-600 font-bold ml-2">
                        {choice.cost > 0 ? `-$${choice.cost}` : 'Free'}
                      </span>
                    </div>
                    {Object.keys(choice.effects).length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {Object.entries(choice.effects).map(([key, value]) => (
                          <span
                            key={key}
                            className={`text-xs px-2 py-1 rounded-full ${
                              (value || 0) > 0 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                            }`}
                          >
                            {(value || 0) > 0 ? '+' : ''}
                            {value}% {key.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Continue 🎮
              </motion.button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
