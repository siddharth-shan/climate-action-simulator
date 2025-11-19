'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface EducationalPopupProps {
  show: boolean;
  funFact: string | null;
  onClose: () => void;
}

export default function EducationalPopup({ show, funFact, onClose }: EducationalPopupProps) {
  return (
    <AnimatePresence>
      {show && funFact && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 10 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="bg-gradient-to-br from-yellow-100 to-green-100 rounded-3xl p-8 max-w-lg shadow-2xl border-4 border-yellow-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-4">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: 3 }}
                className="text-6xl mb-4"
              >
                💡
              </motion.div>
              <h3 className="text-3xl font-bold text-green-700 mb-2">Fun Fact!</h3>
            </div>

            <p className="text-lg text-gray-800 mb-6 leading-relaxed">{funFact}</p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Awesome! Let's Continue! 🚀
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
