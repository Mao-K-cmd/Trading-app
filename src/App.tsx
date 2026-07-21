import React, { useState, useEffect, useRef } from 'react';
import { Asset, NewsItem, TabId } from './types';
import { INITIAL_ASSETS, INITIAL_NEWS } from './data';
import { BottomNav } from './components/BottomNav';
import { MarketsView } from './components/MarketsView';
import { WatchlistView } from './components/WatchlistView';
import { NewsView } from './components/NewsView';
import { ChartView } from './components/ChartView';
import { MenuView } from './components/MenuView';
import { AssetDetailModal } from './components/AssetDetailModal';
import { Search, X, BarChart2, Radio, Bell } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('markets');
  const [assets, setAssets] = useState<Asset[]>(() => INITIAL_ASSETS);
  const [news] = useState<NewsItem[]>(() => INITIAL_NEWS);
  const [watchlist, setWatchlist] = useState<string[]>(['AAPL', 'TSLA', 'NVDA']);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [tickersFlashed, setTickersFlashed] = useState<Record<string, 'up' | 'down' | null>>({});
  const [simulationSpeed, setSimulationSpeed] = useState<'paused' | 'normal' | 'rapid'>('normal');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Simulation loop for live price ticking
  const simulationRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (simulationRef.current) {
      clearInterval(simulationRef.current);
    }

    if (simulationSpeed === 'paused') return;

    const intervalTime = simulationSpeed === 'normal' ? 3000 : 1000;

    simulationRef.current = setInterval(() => {
      // Pick 1 or 2 random assets to update
      const updateCount = Math.floor(Math.random() * 2) + 1;
      const updatedSymbols: string[] = [];

      setAssets((prevAssets) => {
        const nextAssets = prevAssets.map((asset) => {
          // 25% chance of updating this asset if it's in our random batch
          if (Math.random() > 0.3 || updatedSymbols.length >= updateCount) {
            return asset;
          }

          updatedSymbols.push(asset.symbol);

          // Calculate small random tick (-0.4% to +0.5%)
          const percentChange = (Math.random() * 0.9 - 0.4) / 100;
          const priceDiff = asset.price * percentChange;
          const newPrice = Number((asset.price + priceDiff).toFixed(asset.type === 'FOREX' ? 4 : 2));
          const direction = newPrice >= asset.price ? 'up' : 'down';

          // Visual flash state trigger
          setTickersFlashed((prev) => ({
            ...prev,
            [asset.symbol]: direction
          }));

          // Clear flash state after 800ms
          setTimeout(() => {
            setTickersFlashed((prev) => ({
              ...prev,
              [asset.symbol]: null
            }));
          }, 800);

          // Update history array by appending new price and keeping the last 12 points
          const newHistory = [...asset.history, newPrice];
          if (newHistory.length > 12) {
            newHistory.shift();
          }

          // Recalculate daily percentage change
          const newChange = Number((asset.change + percentChange * 100).toFixed(2));

          return {
            ...asset,
            price: newPrice,
            change: newChange,
            history: newHistory,
            high: Math.max(asset.high, newPrice),
            low: Math.min(asset.low, newPrice)
          };
        });

        return nextAssets;
      });
    }, intervalTime);

    return () => {
      if (simulationRef.current) {
        clearInterval(simulationRef.current);
      }
    };
  }, [simulationSpeed]);

  // Watchlist Toggle Handler
  const handleToggleWatchlist = (symbol: string) => {
    setWatchlist((prev) =>
      prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol]
    );
  };

  // Reset Ticker Prices Handler
  const handleResetPrices = () => {
    setAssets(INITIAL_ASSETS);
    setTickersFlashed({});
  };

  // Filtered search results
  const searchResults = searchQuery.trim() === ''
    ? []
    : assets.filter(
        (asset) =>
          asset.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
          asset.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#171b26] flex flex-col font-sans max-w-xl mx-auto border-x border-border-subtle relative shadow-md">
      
      {/* Top Header Bar */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md z-50 border-b border-border-subtle h-14 flex items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-lg bg-gray-50 text-gray-800 border border-gray-100">
            <BarChart2 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-lg font-extrabold tracking-tight text-gray-900 leading-none">Markets</h1>
            {simulationSpeed !== 'paused' && (
              <span className="text-[9px] text-success-green font-mono flex items-center gap-1 mt-0.5 animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-success-green inline-block"></span>
                Simulation Feed Active
              </span>
            )}
          </div>
        </div>

        {/* Action button */}
        <div className="flex items-center gap-2">
          {simulationSpeed !== 'paused' && (
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-green-50 text-success-green border border-green-100 font-mono">
              {simulationSpeed === 'rapid' ? 'RAPID 1s' : 'LIVE 3s'}
            </span>
          )}
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 rounded-full hover:bg-surface-gray transition-colors text-gray-600 focus:outline-none"
            title="Search Assets"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 px-5 pt-4 pb-24 overflow-x-hidden">
        {activeTab === 'markets' && (
          <MarketsView
            assets={assets}
            onSelectAsset={setSelectedAsset}
            news={news}
            onSelectNews={(item) => {
              // Open relevant info as a details view
              const relatedAsset = assets.find(a => item.title.includes(a.name.split(' ')[0]) || item.content.includes(a.symbol));
              if (relatedAsset) {
                setSelectedAsset(relatedAsset);
              } else {
                // Otherwise open first asset as mock container
                setSelectedAsset(assets[0]);
              }
            }}
            tickersFlashed={tickersFlashed}
            watchlistSymbols={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
          />
        )}

        {activeTab === 'watchlist' && (
          <WatchlistView
            assets={assets}
            watchlistSymbols={watchlist}
            onSelectAsset={setSelectedAsset}
            onToggleWatchlist={handleToggleWatchlist}
            tickersFlashed={tickersFlashed}
          />
        )}

        {activeTab === 'chart' && (
          <ChartView
            assets={assets}
            onSelectAsset={setSelectedAsset}
          />
        )}

        {activeTab === 'news' && (
          <NewsView news={news} />
        )}

        {activeTab === 'menu' && (
          <MenuView
            simulationSpeed={simulationSpeed}
            onChangeSpeed={setSimulationSpeed}
            onResetPrices={handleResetPrices}
            userEmail="mao.kubodera@gmail.com"
          />
        )}
      </main>

      {/* Bottom Floating Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        watchlistCount={watchlist.length}
      />

      {/* Asset Detail Popup Bottom Sheet Modal */}
      {selectedAsset && (
        <AssetDetailModal
          asset={selectedAsset}
          onClose={() => setSelectedAsset(null)}
          isWatchlisted={watchlist.includes(selectedAsset.symbol)}
          onToggleWatchlist={() => handleToggleWatchlist(selectedAsset.symbol)}
        />
      )}

      {/* Instant Search Overlay Modal */}
      {searchOpen && (
        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-xs z-[110] flex justify-center items-start pt-16 px-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-border-subtle flex flex-col max-h-[70vh]">
            
            {/* Search input header */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search symbol (e.g. AAPL, BTC, SPX)..."
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-border-subtle focus:border-primary rounded-xl text-xs font-medium focus:outline-none placeholder:text-gray-400"
                  autoFocus
                />
              </div>
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results list */}
            <div className="overflow-y-auto divide-y divide-gray-50 flex-1 max-h-[50vh] hide-scrollbar">
              {searchQuery.trim() === '' ? (
                <div className="p-6 text-center text-xs text-gray-400 font-sans">
                  Type a brand or ticker symbol to begin searching.
                </div>
              ) : searchResults.length === 0 ? (
                <div className="p-6 text-center text-xs text-gray-400 font-sans">
                  No tickers matching "{searchQuery}"
                </div>
              ) : (
                searchResults.map((asset) => (
                  <div
                    key={asset.symbol}
                    onClick={() => {
                      setSelectedAsset(asset);
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="p-3.5 flex items-center justify-between hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {asset.logo ? (
                        <div className="w-8 h-8 rounded-full overflow-hidden border border-border-subtle bg-white flex items-center justify-center">
                          <img src={asset.logo} alt={asset.name} className="w-5 h-5 object-contain" referrerPolicy="no-referrer" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-[10px] text-white font-bold font-mono">
                          {asset.symbol.substring(0, 3)}
                        </div>
                      )}
                      <div>
                        <div className="font-sans font-bold text-xs text-gray-900">{asset.symbol}</div>
                        <div className="text-[10px] text-gray-400 font-sans">{asset.name}</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-mono text-xs font-bold text-gray-900">${asset.price}</div>
                      <span className={`text-[10px] font-bold font-mono ${asset.change >= 0 ? 'text-success-green' : 'text-danger-red'}`}>
                        {asset.change >= 0 ? '+' : ''}{asset.change.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
