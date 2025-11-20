'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { NewsItem } from '@/types/game';
import { useState } from 'react';

interface NewsFeedProps {
  newsHistory: NewsItem[];
}

export default function NewsFeed({ newsHistory }: NewsFeedProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const recentNews = newsHistory.slice(-5).reverse();
  const displayNews = isExpanded ? newsHistory.slice().reverse() : recentNews;

  const getNewsIcon = (type: string) => {
    switch (type) {
      case 'positive':
        return '✨';
      case 'negative':
        return '⚠️';
      default:
        return '📰';
    }
  };

  const getNewsBg = (type: string) => {
    switch (type) {
      case 'positive':
        return 'bg-green-50 border-green-200';
      case 'negative':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl max-h-96 overflow-hidden flex flex-col">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          📰 News Feed
          <span className="text-sm bg-blue-500 text-white px-2 py-1 rounded-full">{newsHistory.length}</span>
        </h3>
        {newsHistory.length > 5 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-sm text-blue-600 hover:text-blue-800 font-semibold"
          >
            {isExpanded ? 'Show Less ▲' : 'Show All ▼'}
          </button>
        )}
      </div>

      <div className="overflow-y-auto flex-1 space-y-2 pr-2">
        <AnimatePresence>
          {displayNews.map((news, index) => (
            <motion.div
              key={`${news.turn}-${index}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.05 }}
              className={`p-3 rounded-lg border-2 ${getNewsBg(news.type)}`}
            >
              <div className="flex items-start gap-2">
                <span className="text-2xl flex-shrink-0">{getNewsIcon(news.type)}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-gray-500">Turn {news.turn}</span>
                    <h4 className="font-bold text-gray-800 text-sm truncate">{news.title}</h4>
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-2">{news.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
