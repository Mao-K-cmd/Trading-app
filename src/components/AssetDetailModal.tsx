import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Asset } from '../types';
import { InteractiveChart } from './InteractiveChart';
import { X, Star, Volume2, TrendingUp, HelpCircle } from 'lucide-react';

interface AssetDetailModalProps {
  asset: Asset | null;
  onClose: () => void;
  isWatchlisted: boolean;
  onToggleWatchlist: () => void;
}

export const AssetDetailModal: React.FC<AssetDetailModalProps> = ({
  asset,
  onClose,
  isWatchlisted,
  onToggleWatchlist
}) => {
  return (
    <AnimatePresence>
      {asset && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-gray-900/40 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ y: '100%', opacity: 0.5 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative bg-[#faf8ff] w-full max-w-2xl rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden border-t sm:border border-border-subtle z-10 max-h-[90vh] sm:max-h-[95vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-border-subtle flex justify-between items-center bg-white">
              <div className="flex items-center gap-3">
                {asset.logo ? (
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-border-subtle flex items-center justify-center bg-surface-gray">
                    <img src={asset.logo} alt={asset.name} className="w-7 h-7 object-contain" referrerPolicy="no-referrer" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-xs text-white font-bold font-mono">
                    {asset.symbol.substring(0, 3)}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-headline-md text-lg font-bold text-gray-900">{asset.symbol}</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-sans tracking-wide">
                      {asset.type}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 font-sans">{asset.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Watchlist Star Button */}
                <button
                  onClick={onToggleWatchlist}
                  className={`p-2 rounded-full transition-colors duration-150 ${
                    isWatchlisted
                      ? 'bg-amber-50 hover:bg-amber-100 text-amber-500'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-600'
                  }`}
                  title={isWatchlisted ? "Remove from Watchlist" : "Add to Watchlist"}
                >
                  <Star className="w-5 h-5" fill={isWatchlisted ? "currentColor" : "none"} />
                </button>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 hide-scrollbar">
              {/* Interactive Chart */}
              <div>
                <InteractiveChart asset={asset} color={asset.change >= 0 ? '#089981' : '#F23645'} />
              </div>

              {/* Company Description */}
              <div className="bg-white rounded-xl p-5 border border-border-subtle space-y-3">
                <div className="flex items-center gap-2 text-gray-900 font-semibold text-sm">
                  <HelpCircle className="w-4 h-4 text-primary" />
                  <span>About {asset.name}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed font-sans">
                  {asset.description}
                </p>
              </div>

              {/* Advanced Indicators */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 border border-border-subtle flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-green-50 text-success-green">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold tracking-wider font-display uppercase block">Day High</span>
                    <span className="text-sm font-bold font-mono text-gray-800">
                      ${asset.high.toLocaleString(undefined, { minimumFractionDigits: asset.type === 'FOREX' ? 4 : 2 })}
                    </span>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 border border-border-subtle flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-red-50 text-danger-red">
                    <TrendingUp className="w-5 h-5 rotate-180" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold tracking-wider font-display uppercase block">Day Low</span>
                    <span className="text-sm font-bold font-mono text-gray-800">
                      ${asset.low.toLocaleString(undefined, { minimumFractionDigits: asset.type === 'FOREX' ? 4 : 2 })}
                    </span>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 border border-border-subtle flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                    <Volume2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold tracking-wider font-display uppercase block">Total Volume</span>
                    <span className="text-sm font-bold font-mono text-gray-800">{asset.volume}</span>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 border border-border-subtle flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gray-50 text-gray-600">
                    <span className="text-xs font-bold font-mono">OP</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold tracking-wider font-display uppercase block">Opening Price</span>
                    <span className="text-sm font-bold font-mono text-gray-800">
                      ${asset.open.toLocaleString(undefined, { minimumFractionDigits: asset.type === 'FOREX' ? 4 : 2 })}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar Action */}
            <div className="px-6 py-4 bg-white border-t border-border-subtle flex justify-between items-center">
              <div className="text-left">
                <span className="text-[10px] font-semibold text-gray-400 tracking-wider block font-display uppercase">CURRENT PRICE</span>
                <span className="text-lg font-bold font-mono text-gray-900">${asset.price.toLocaleString(undefined, { minimumFractionDigits: asset.type === 'FOREX' ? 4 : 2 })}</span>
              </div>
              <button
                onClick={onToggleWatchlist}
                className={`px-5 py-2.5 rounded-lg text-xs font-bold font-sans transition-all duration-150 flex items-center gap-2 ${
                  isWatchlisted
                    ? 'bg-amber-500 hover:bg-amber-600 text-white'
                    : 'bg-primary hover:bg-primary/90 text-white'
                }`}
              >
                <Star className="w-4 h-4" fill={isWatchlisted ? "currentColor" : "none"} />
                {isWatchlisted ? 'In Watchlist' : 'Add to Watchlist'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
