import React, { useState } from 'react';
import { NewsItem } from '../types';
import { Newspaper, ChevronRight, Share2, BookOpen, Clock, Tag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface NewsViewProps {
  news: NewsItem[];
}

export const NewsView: React.FC<NewsViewProps> = ({ news }) => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [sourceFilter, setSourceFilter] = useState<string>('ALL');

  // Unique list of news sources
  const sources = ['ALL', ...Array.from(new Set(news.map(n => n.source)))];

  const filteredNews = sourceFilter === 'ALL'
    ? news
    : news.filter(n => n.source === sourceFilter);

  return (
    <div className="space-y-6">
      {/* News Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] text-gray-400 font-bold tracking-wider font-sans uppercase">WORLD FINANCE NEWS FEED</span>
          <h2 className="text-xl font-bold font-sans text-gray-900 mt-0.5">Market Intelligence</h2>
        </div>
        <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
          <Newspaper className="w-5 h-5" />
        </div>
      </div>

      {/* Sources horizontal selector */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6">
        {sources.map(source => (
          <button
            key={source}
            onClick={() => setSourceFilter(source)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold font-sans transition-all duration-150 whitespace-nowrap border ${
              sourceFilter === source
                ? 'bg-gray-900 text-white border-gray-900 shadow-sm'
                : 'bg-white text-gray-500 border-gray-200 hover:text-gray-800 hover:border-gray-300'
            }`}
          >
            {source}
          </button>
        ))}
      </div>

      {/* Hero featured news item (shows the first element in the feed) */}
      {filteredNews.length > 0 && sourceFilter === 'ALL' && (
        <div
          onClick={() => setSelectedNews(filteredNews[0])}
          className="group cursor-pointer bg-white border border-border-subtle rounded-2xl overflow-hidden hover:border-gray-300 transition-all duration-150 hover:shadow-sm"
        >
          <div className="relative h-48 sm:h-64 bg-gray-100 overflow-hidden">
            <img
              src={filteredNews[0].imageUrl}
              alt={filteredNews[0].title}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4 bg-gray-900/90 backdrop-blur-xs text-white text-[10px] font-bold font-sans tracking-widest px-2.5 py-1 rounded-md uppercase">
              {filteredNews[0].source}
            </div>
          </div>
          <div className="p-5 space-y-2">
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-semibold font-sans uppercase">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              <span>{filteredNews[0].time}</span>
            </div>
            <h3 className="font-sans font-bold text-base sm:text-lg text-gray-900 leading-snug group-hover:text-primary transition-colors duration-150">
              {filteredNews[0].title}
            </h3>
            <p className="text-xs text-gray-500 font-sans leading-relaxed line-clamp-3">
              {filteredNews[0].content}
            </p>
          </div>
        </div>
      )}

      {/* Main News List */}
      <div className="space-y-4">
        <h3 className="text-[11px] font-bold text-gray-400 tracking-wider font-sans uppercase">
          {sourceFilter === 'ALL' ? 'Remaining Stories' : `${sourceFilter} Press Releases`}
        </h3>

        <div className="space-y-3.5">
          {filteredNews
            .filter((_, i) => sourceFilter !== 'ALL' || i > 0) // Skip the hero item only if ALL is filtered
            .map(item => (
              <div
                key={item.id}
                onClick={() => setSelectedNews(item)}
                className="flex gap-4 group cursor-pointer bg-white border border-border-subtle p-3.5 rounded-xl hover:border-gray-300 transition-all duration-150 hover:shadow-xs"
              >
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-sans tracking-wide uppercase block mb-1">
                      {item.source} • {item.time}
                    </span>
                    <h4 className="font-sans font-bold text-sm text-gray-900 leading-snug group-hover:text-primary transition-colors duration-150 line-clamp-2">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-[11px] text-gray-500 font-sans truncate mt-1">
                    {item.content}
                  </p>
                </div>
                <div className="w-20 h-20 rounded-lg bg-surface-gray border border-border-subtle flex-shrink-0 overflow-hidden shadow-xs">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNews(null)}
              className="absolute inset-0 bg-gray-900/45 backdrop-blur-xs"
            />

            {/* Modal */}
            <motion.div
              initial={{ y: '100%', opacity: 0.5 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative bg-white w-full max-w-xl rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden border-t sm:border border-border-subtle z-10 max-h-[85vh] sm:max-h-[90vh] flex flex-col"
            >
              <div className="h-48 sm:h-56 bg-gray-100 overflow-hidden relative flex-shrink-0">
                <img
                  src={selectedNews.imageUrl}
                  alt={selectedNews.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <div className="bg-primary text-white text-[9px] font-bold font-sans tracking-widest px-2 py-0.5 rounded-sm uppercase inline-block mb-1.5">
                    {selectedNews.source}
                  </div>
                  <h3 className="font-display font-bold text-white text-base sm:text-lg leading-snug drop-shadow-xs">
                    {selectedNews.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-1.5 hover:bg-black/75 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Reader body */}
              <div className="p-6 overflow-y-auto space-y-4 flex-1 font-sans hide-scrollbar">
                <div className="flex justify-between items-center pb-3 border-b border-gray-100 text-[10px] text-gray-400 font-semibold tracking-wider font-sans uppercase">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>PUBLISHED {selectedNews.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" />
                    <span>MARKETS NEWS</span>
                  </div>
                </div>

                <div className="text-sm text-gray-700 leading-relaxed space-y-4">
                  <p className="font-medium text-gray-900 font-sans">
                    {selectedNews.content}
                  </p>
                  <p>
                    Financial observers continue to weigh the macroeconomic implications of these recent market activities. Market volatility remains structured as institutional trading divisions navigate potential interest rate cuts and technical trend support boundaries.
                  </p>
                  <p>
                    Analysts suggest retail traders retain moderate liquid portfolios until central banks clarify policy directives in the upcoming quarterly statement. Maintain watchlists for high-beta sectors which might experience sudden spikes.
                  </p>
                </div>
              </div>

              {/* Bottom footer bar */}
              <div className="px-6 py-4 bg-gray-50 border-t border-border-subtle flex justify-between items-center flex-shrink-0">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-gray-400" />
                  <span className="text-[10px] text-gray-500 font-bold font-sans tracking-wide">3 MINUTE READ</span>
                </div>
                <button className="text-xs text-primary font-bold font-sans flex items-center gap-1.5 hover:underline">
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Article</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
