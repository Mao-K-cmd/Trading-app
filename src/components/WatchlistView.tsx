import React, { useState } from 'react';
import { Asset } from '../types';
import { Sparkline } from './Sparkline';
import { Star, ArrowUpRight, ArrowDownRight, Search, Heart, Trash2 } from 'lucide-react';

interface WatchlistViewProps {
  assets: Asset[];
  watchlistSymbols: string[];
  onSelectAsset: (asset: Asset) => void;
  onToggleWatchlist: (symbol: string) => void;
  tickersFlashed: Record<string, 'up' | 'down' | null>;
}

export const WatchlistView: React.FC<WatchlistViewProps> = ({
  assets,
  watchlistSymbols,
  onSelectAsset,
  onToggleWatchlist,
  tickersFlashed
}) => {
  const [search, setSearch] = useState('');

  // Get only assets that are in the watchlist
  const watchlistedAssets = assets.filter((asset) => watchlistSymbols.includes(asset.symbol));

  const filteredAssets = watchlistedAssets.filter(
    (asset) =>
      asset.symbol.toLowerCase().includes(search.toLowerCase()) ||
      asset.name.toLowerCase().includes(search.toLowerCase())
  );

  // Stats computation
  const stats = React.useMemo(() => {
    if (watchlistedAssets.length === 0) return { avgChange: 0, highestGainer: null };
    const totalChange = watchlistedAssets.reduce((sum, item) => sum + item.change, 0);
    const avg = totalChange / watchlistedAssets.length;

    const highest = [...watchlistedAssets].sort((a, b) => b.change - a.change)[0];

    return {
      avgChange: avg,
      highestGainer: highest
    };
  }, [watchlistedAssets]);

  return (
    <div className="space-y-6">
      {/* Watchlist Header and Search */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 font-bold tracking-wider font-sans uppercase">MY TRACKED ASSETS</span>
            <h2 className="text-xl font-bold font-sans text-gray-900 mt-0.5">Your Watchlist</h2>
          </div>
          <div className="bg-amber-50 text-amber-600 px-3 py-1.5 rounded-lg text-xs font-bold font-sans flex items-center gap-1.5 border border-amber-100">
            <Heart className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>{watchlistedAssets.length} Active Tickers</span>
          </div>
        </div>

        {/* Watchlist Stats Banner */}
        {watchlistedAssets.length > 0 && (
          <div className="grid grid-cols-2 gap-4 bg-white border border-border-subtle p-4 rounded-xl shadow-xs">
            <div className="border-r border-gray-100 pr-2">
              <span className="text-[10px] text-gray-400 font-bold tracking-wider font-sans uppercase block">AVERAGE CHANGE</span>
              <span className={`text-base font-bold font-mono block mt-1 ${stats.avgChange >= 0 ? 'text-success-green' : 'text-danger-red'}`}>
                {stats.avgChange >= 0 ? '+' : ''}{stats.avgChange.toFixed(2)}%
              </span>
            </div>
            <div className="pl-2">
              <span className="text-[10px] text-gray-400 font-bold tracking-wider font-sans uppercase block">TOP GAINER</span>
              {stats.highestGainer ? (
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-sm font-bold font-sans text-gray-800">{stats.highestGainer.symbol}</span>
                  <span className="text-xs font-semibold text-success-green font-mono">+{stats.highestGainer.change.toFixed(2)}%</span>
                </div>
              ) : (
                <span className="text-xs text-gray-400 font-sans">N/A</span>
              )}
            </div>
          </div>
        )}

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search within watchlist..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-border-subtle focus:border-primary rounded-xl text-xs font-medium font-sans focus:outline-none transition-all placeholder:text-gray-400 shadow-xs"
          />
        </div>
      </div>

      {/* Main Watchlist List */}
      {watchlistedAssets.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-border-subtle p-6 space-y-4">
          <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto border border-amber-100">
            <Star className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-sans font-bold text-sm text-gray-800">Your Watchlist is Empty</h3>
            <p className="text-xs text-gray-500 font-sans max-w-sm mx-auto leading-relaxed">
              Find any stock, crypto, or forex pair in the Markets tab and tap the star icon to begin tracking them in real-time.
            </p>
          </div>
        </div>
      ) : filteredAssets.length === 0 ? (
        <div className="text-center py-10 bg-white rounded-xl border border-border-subtle p-6 text-gray-400 text-xs font-sans">
          No matches found for "{search}"
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-border-subtle divide-y divide-gray-100 overflow-hidden shadow-xs">
          {filteredAssets.map((asset) => {
            const isUp = asset.change >= 0;
            const flash = tickersFlashed[asset.symbol];

            return (
              <div
                key={asset.symbol}
                className={`p-4 flex items-center justify-between hover:bg-gray-50/50 cursor-pointer transition-all duration-150 ${
                  flash === 'up' ? 'tick-up' : flash === 'down' ? 'tick-down' : ''
                }`}
              >
                {/* Left details */}
                <div className="flex items-center gap-3 flex-1 min-w-0" onClick={() => onSelectAsset(asset)}>
                  {asset.logo ? (
                    <div className="w-9 h-9 rounded-full overflow-hidden border border-border-subtle bg-white flex items-center justify-center flex-shrink-0">
                      <img src={asset.logo} alt={asset.name} className="w-6 h-6 object-contain" referrerPolicy="no-referrer" />
                    </div>
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-xs text-white font-bold font-mono flex-shrink-0">
                      {asset.symbol.substring(0, 3)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="font-sans font-bold text-sm text-gray-900 flex items-center gap-2">
                      <span>{asset.symbol}</span>
                      <span className="text-[9px] font-bold px-1.5 py-0.2 bg-gray-100 text-gray-500 rounded-md font-sans uppercase">
                        {asset.type}
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-400 font-sans truncate">{asset.name}</div>
                  </div>
                </div>

                {/* Micro Sparkline */}
                <div className="w-20 h-8 hidden sm:block mr-4" onClick={() => onSelectAsset(asset)}>
                  <Sparkline
                    data={asset.history}
                    width={80}
                    height={24}
                    strokeColor={isUp ? '#089981' : '#F23645'}
                    strokeWidth={1.5}
                  />
                </div>

                {/* Right prices */}
                <div className="text-right flex items-center gap-3">
                  <div onClick={() => onSelectAsset(asset)}>
                    <div className="font-mono text-sm font-bold text-gray-900">
                      ${asset.price.toLocaleString(undefined, { minimumFractionDigits: asset.type === 'FOREX' ? 4 : 2 })}
                    </div>
                    <div className={`font-mono text-xs font-semibold flex items-center justify-end gap-0.5 mt-0.5 ${
                      isUp ? 'text-success-green' : 'text-danger-red'
                    }`}>
                      {isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {isUp ? '+' : ''}{asset.change.toFixed(2)}%
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWatchlist(asset.symbol);
                    }}
                    className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                    title="Remove from Watchlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
