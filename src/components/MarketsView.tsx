import React, { useState } from 'react';
import { Asset, AssetType, NewsItem } from '../types';
import { Sparkline } from './Sparkline';
import { ArrowUpRight, ArrowDownRight, RefreshCw, Star } from 'lucide-react';

interface MarketsViewProps {
  assets: Asset[];
  onSelectAsset: (asset: Asset) => void;
  news: NewsItem[];
  onSelectNews: (news: NewsItem) => void;
  tickersFlashed: Record<string, 'up' | 'down' | null>;
  watchlistSymbols: string[];
  onToggleWatchlist: (symbol: string) => void;
}

export const MarketsView: React.FC<MarketsViewProps> = ({
  assets,
  onSelectAsset,
  news,
  onSelectNews,
  tickersFlashed,
  watchlistSymbols,
  onToggleWatchlist
}) => {
  const [selectedAssetClass, setSelectedAssetClass] = useState<AssetType | 'ALL'>('ALL');
  const [activeMoversTab, setActiveMoversTab] = useState<'gainers' | 'losers' | 'active'>('gainers');

  // Filtered assets based on top chip navigation
  const filteredAssets = selectedAssetClass === 'ALL'
    ? assets
    : assets.filter(a => a.type === selectedAssetClass);

  // S&P 500 featured index
  const sp500 = assets.find(a => a.symbol === 'SPX') || assets[0];

  // Logic to determine movers
  const moversData = React.useMemo(() => {
    // Sort all stocks by absolute performance
    const stocksOnly = assets.filter(a => a.type === 'STOCKS');
    
    if (activeMoversTab === 'gainers') {
      return [...stocksOnly].sort((a, b) => b.change - a.change).slice(0, 5);
    } else if (activeMoversTab === 'losers') {
      return [...stocksOnly].sort((a, b) => a.change - b.change).slice(0, 5);
    } else {
      // Active: highest trading volumes (represented by raw volume estimates)
      return [...stocksOnly]
        .sort((a, b) => parseFloat(b.volume) - parseFloat(a.volume))
        .slice(0, 5);
    }
  }, [assets, activeMoversTab]);

  return (
    <div className="space-y-6">
      {/* Asset Class Chip Navigation */}
      <nav className="sticky top-12 z-40 bg-white border-b border-border-subtle overflow-x-auto hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6">
        <div className="flex items-center h-12 gap-6 whitespace-nowrap">
          {(['ALL', 'STOCKS', 'CRYPTO', 'FOREX', 'INDICES', 'FUTURES'] as const).map((ac) => (
            <button
              key={ac}
              onClick={() => setSelectedAssetClass(ac)}
              className={`font-sans font-semibold text-xs tracking-wider h-full px-1 border-b-2 transition-all duration-150 ${
                selectedAssetClass === ac
                  ? 'text-primary border-primary'
                  : 'text-gray-400 border-transparent hover:text-gray-700'
              }`}
            >
              {ac}
            </button>
          ))}
        </div>
      </nav>

      {/* Featured Index Card */}
      {selectedAssetClass === 'ALL' && sp500 && (
        <section>
          <h2 className="text-[11px] font-bold text-gray-400 tracking-wider font-sans mb-3 uppercase">FEATURED</h2>
          <div
            onClick={() => onSelectAsset(sp500)}
            className="bg-white border border-border-subtle hover:border-gray-300 rounded-xl p-5 flex flex-col gap-4 cursor-pointer transition-all duration-150 shadow-xs hover:shadow-sm"
          >
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[9px] text-white font-bold font-mono">
                    {sp500.symbol}
                  </span>
                  <span className="font-sans font-bold text-base text-gray-900">{sp500.name}</span>
                </div>
                <p className="text-[10px] text-gray-400 font-sans mt-1">INDEX • {sp500.symbol}</p>
              </div>
              <div className="text-right">
                <div className="font-mono text-xl font-bold text-gray-900">
                  {sp500.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
                <div className="text-success-green font-mono text-xs flex items-center justify-end font-semibold gap-0.5 mt-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  +{sp500.change.toFixed(2)}%
                </div>
              </div>
            </div>

            {/* Sparkline Visual Component */}
            <div className="w-full h-24 overflow-hidden rounded-lg bg-gray-50/50 flex items-center justify-center p-2">
              <div className="w-full">
                <Sparkline
                  data={sp500.history}
                  width={550}
                  height={80}
                  strokeColor="#089981"
                  strokeWidth={2.5}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Selected Asset Grid List */}
      {selectedAssetClass !== 'ALL' && (
        <section className="animate-fade-in">
          <h2 className="text-[11px] font-bold text-gray-400 tracking-wider font-sans mb-3 uppercase">{selectedAssetClass} DIRECTORY</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredAssets.map((asset) => {
              const isUp = asset.change >= 0;
              const flash = tickersFlashed[asset.symbol];
              return (
                <div
                  key={asset.symbol}
                  onClick={() => onSelectAsset(asset)}
                  className={`bg-white border border-border-subtle hover:border-gray-300 rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all duration-150 ${
                    flash === 'up' ? 'tick-up' : flash === 'down' ? 'tick-down' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {asset.logo ? (
                      <div className="w-9 h-9 rounded-full overflow-hidden border border-border-subtle bg-surface-gray flex items-center justify-center">
                        <img src={asset.logo} alt={asset.name} className="w-6 h-6 object-contain" referrerPolicy="no-referrer" />
                      </div>
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-xs text-white font-bold font-mono">
                        {asset.symbol.substring(0, 3)}
                      </div>
                    )}
                    <div>
                      <div className="font-sans font-bold text-sm text-gray-900">{asset.symbol}</div>
                      <div className="text-[11px] text-gray-400 font-sans truncate max-w-[120px]">{asset.name}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-24 h-10 hidden sm:block">
                      <Sparkline
                        data={asset.history}
                        width={96}
                        height={32}
                        strokeColor={isUp ? '#089981' : '#F23645'}
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-sm font-bold text-gray-900">
                        ${asset.price.toLocaleString(undefined, { minimumFractionDigits: asset.type === 'FOREX' ? 4 : 2 })}
                      </div>
                      <div className={`font-mono text-xs font-semibold flex items-center justify-end gap-0.5 mt-0.5 ${isUp ? 'text-success-green' : 'text-danger-red'}`}>
                        {isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {isUp ? '+' : ''}{asset.change.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Market Movers Section (Only shown in main view) */}
      {selectedAssetClass === 'ALL' && (
        <section>
          <div className="flex items-baseline justify-between mb-4 border-b border-border-subtle">
            <div className="flex gap-4">
              {(['gainers', 'losers', 'active'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveMoversTab(tab)}
                  className={`pb-2 text-sm font-sans tracking-wide capitalize transition-all duration-150 ${
                    activeMoversTab === tab
                      ? 'text-gray-900 font-bold border-b-2 border-primary'
                      : 'text-gray-400 font-medium hover:text-gray-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button
              onClick={() => setSelectedAssetClass('STOCKS')}
              className="text-primary text-[11px] font-bold tracking-wider hover:underline font-sans uppercase"
            >
              VIEW ALL
            </button>
          </div>

          <div className="bg-white rounded-xl border border-border-subtle divide-y divide-gray-100 overflow-hidden shadow-xs">
            {moversData.map((asset) => {
              const isUp = asset.change >= 0;
              const flash = tickersFlashed[asset.symbol];
              const isWatchlisted = watchlistSymbols.includes(asset.symbol);

              return (
                <div
                  key={asset.symbol}
                  className={`p-3.5 flex items-center justify-between hover:bg-gray-50/50 cursor-pointer transition-colors duration-150 ${
                    flash === 'up' ? 'tick-up' : flash === 'down' ? 'tick-down' : ''
                  }`}
                >
                  {/* Left Side Info */}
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
                      <div className="font-sans font-bold text-sm text-gray-900 flex items-center gap-1.5">
                        <span>{asset.symbol}</span>
                        {isWatchlisted && <Star className="w-3 h-3 fill-amber-400 text-amber-400" />}
                      </div>
                      <div className="text-[11px] text-gray-400 font-sans truncate">{asset.name}</div>
                    </div>
                  </div>

                  {/* Sparkline Preview */}
                  <div className="w-20 h-8 hidden sm:block mr-4" onClick={() => onSelectAsset(asset)}>
                    <Sparkline
                      data={asset.history}
                      width={80}
                      height={24}
                      strokeColor={isUp ? '#089981' : '#F23645'}
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Right Side Pricing */}
                  <div className="text-right flex items-center gap-3">
                    <div onClick={() => onSelectAsset(asset)}>
                      <div className="font-mono text-sm font-bold text-gray-900">${asset.price.toFixed(2)}</div>
                      <div className={`font-mono text-xs font-semibold flex items-center justify-end gap-0.5 mt-0.5 ${
                        isUp ? 'text-success-green' : 'text-danger-red'
                      }`}>
                        {isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {isUp ? '+' : ''}{asset.change.toFixed(2)}%
                      </div>
                    </div>

                    {/* Quick Watchlist Toggle */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWatchlist(asset.symbol);
                      }}
                      className={`p-1.5 rounded-full transition-colors ${
                        isWatchlisted ? 'text-amber-400 hover:bg-amber-50' : 'text-gray-300 hover:bg-gray-100 hover:text-gray-500'
                      }`}
                    >
                      <Star className="w-4 h-4" fill={isWatchlisted ? "currentColor" : "none"} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* News Feed Section */}
      {selectedAssetClass === 'ALL' && (
        <section className="pb-4">
          <h2 className="text-[11px] font-bold text-gray-400 tracking-wider font-sans mb-4 uppercase">LATEST NEWS</h2>
          <div className="space-y-4">
            {news.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectNews(item)}
                className="flex gap-4 group cursor-pointer bg-white border border-border-subtle p-3.5 rounded-xl hover:border-gray-300 transition-all duration-150 hover:shadow-xs"
              >
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 font-sans tracking-wide uppercase mb-1.5">
                      {item.source} • {item.time}
                    </p>
                    <h3 className="font-sans font-bold text-sm text-gray-900 leading-snug group-hover:text-primary transition-colors duration-150 line-clamp-2">
                      {item.title}
                    </h3>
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

          <button
            onClick={() => onSelectNews(news[0])}
            className="w-full mt-4 py-3 border border-border-subtle bg-white hover:bg-gray-50 text-gray-600 font-sans font-bold text-xs tracking-wider rounded-xl transition-colors text-center uppercase"
          >
            More Market News
          </button>
        </section>
      )}
    </div>
  );
};
