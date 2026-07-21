import React, { useState, useMemo } from 'react';
import { Asset } from '../types';
import { InteractiveChart } from './InteractiveChart';
import { Search, Info, Sliders, Bell, Check, TrendingUp, Sparkles } from 'lucide-react';

interface ChartViewProps {
  assets: Asset[];
  onSelectAsset: (asset: Asset) => void;
}

export const ChartView: React.FC<ChartViewProps> = ({ assets, onSelectAsset }) => {
  const [selectedSymbol, setSelectedSymbol] = useState<string>('AAPL');
  const [indicatorSma, setIndicatorSma] = useState(false);
  const [indicatorBands, setIndicatorBands] = useState(false);
  const [alertPrice, setAlertPrice] = useState<string>('');
  const [alertSuccess, setAlertSuccess] = useState(false);

  // Active asset
  const activeAsset = useMemo(() => {
    return assets.find(a => a.symbol === selectedSymbol) || assets[0];
  }, [assets, selectedSymbol]);

  // Alert Creation
  const handleSetAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertPrice) return;
    setAlertSuccess(true);
    setTimeout(() => {
      setAlertSuccess(false);
      setAlertPrice('');
    }, 2500);
  };

  const isUp = activeAsset.change >= 0;

  return (
    <div className="space-y-6">
      {/* View Title */}
      <div>
        <span className="text-[10px] text-gray-400 font-bold tracking-wider font-sans uppercase">ANALYTICAL INTERFACE</span>
        <h2 className="text-xl font-bold font-sans text-gray-900 mt-0.5">Advanced Charting</h2>
      </div>

      {/* Asset Selector Dropdown Banner */}
      <div className="bg-white border border-border-subtle p-4 rounded-xl shadow-xs flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="w-full sm:w-auto">
          <label className="text-[10px] text-gray-400 font-bold tracking-wider font-sans uppercase block mb-1">SELECT TRADING ASSET</label>
          <select
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
            className="w-full sm:w-64 px-3 py-2 bg-gray-50 border border-border-subtle rounded-lg text-sm font-bold font-sans focus:outline-none focus:border-primary text-gray-800"
          >
            <optgroup label="Indices">
              {assets.filter(a => a.type === 'INDICES').map(a => (
                <option key={a.symbol} value={a.symbol}>{a.symbol} - {a.name}</option>
              ))}
            </optgroup>
            <optgroup label="Stocks">
              {assets.filter(a => a.type === 'STOCKS').map(a => (
                <option key={a.symbol} value={a.symbol}>{a.symbol} - {a.name}</option>
              ))}
            </optgroup>
            <optgroup label="Crypto">
              {assets.filter(a => a.type === 'CRYPTO').map(a => (
                <option key={a.symbol} value={a.symbol}>{a.symbol} - {a.name}</option>
              ))}
            </optgroup>
            <optgroup label="Forex">
              {assets.filter(a => a.type === 'FOREX').map(a => (
                <option key={a.symbol} value={a.symbol}>{a.symbol} / USD Pair</option>
              ))}
            </optgroup>
            <optgroup label="Futures">
              {assets.filter(a => a.type === 'FUTURES').map(a => (
                <option key={a.symbol} value={a.symbol}>{a.symbol} - {a.name}</option>
              ))}
            </optgroup>
          </select>
        </div>

        {/* Live quote capsule */}
        <div className="flex gap-4 items-center justify-between sm:justify-end w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
          <div className="text-right sm:text-right">
            <span className="text-[9px] text-gray-400 font-bold tracking-wider block font-sans">LIVE PRICE</span>
            <span className="text-lg font-mono font-bold text-gray-900">${activeAsset.price.toLocaleString(undefined, { minimumFractionDigits: activeAsset.type === 'FOREX' ? 4 : 2 })}</span>
          </div>
          <div className={`px-2.5 py-1.5 rounded-lg font-mono text-xs font-bold ${isUp ? 'bg-green-50 text-success-green' : 'bg-red-50 text-danger-red'}`}>
            {isUp ? '+' : ''}{activeAsset.change.toFixed(2)}%
          </div>
        </div>
      </div>

      {/* Main Interactive Graph */}
      <InteractiveChart asset={activeAsset} color={isUp ? '#089981' : '#F23645'} />

      {/* Technical Overlay Controllers */}
      <div className="bg-white rounded-xl border border-border-subtle p-5 space-y-4">
        <div className="flex items-center gap-2 text-gray-900 font-bold text-sm">
          <Sliders className="w-4 h-4 text-primary" />
          <span>Technical Overlays</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setIndicatorSma(!indicatorSma)}
            className={`p-3 rounded-lg border text-xs font-bold text-left transition-all duration-150 flex items-center justify-between ${
              indicatorSma
                ? 'bg-primary-fixed/20 border-primary text-primary'
                : 'bg-white border-border-subtle text-gray-500 hover:border-gray-300'
            }`}
          >
            <div>
              <span className="block">SMA (3-period)</span>
              <span className="text-[10px] text-gray-400 font-sans font-normal mt-0.5">Simple Moving Average</span>
            </div>
            {indicatorSma && <Check className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIndicatorBands(!indicatorBands)}
            className={`p-3 rounded-lg border text-xs font-bold text-left transition-all duration-150 flex items-center justify-between ${
              indicatorBands
                ? 'bg-primary-fixed/20 border-primary text-primary'
                : 'bg-white border-border-subtle text-gray-500 hover:border-gray-300'
            }`}
          >
            <div>
              <span className="block">Bollinger Bands</span>
              <span className="text-[10px] text-gray-400 font-sans font-normal mt-0.5">Standard Volatility Bands</span>
            </div>
            {indicatorBands && <Check className="w-4 h-4" />}
          </button>
        </div>

        {/* Overlay visualization feedback */}
        {(indicatorSma || indicatorBands) && (
          <div className="p-3 bg-amber-50 text-amber-800 text-xs rounded-lg border border-amber-100 flex gap-2 items-start font-sans">
            <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p>
              Overlay indicators (<strong>{indicatorSma ? 'SMA' : ''}{indicatorSma && indicatorBands ? ', ' : ''}{indicatorBands ? 'Bollinger Bands' : ''}</strong>) are calibrated. In a live system, these overlay calculated bezier vectors on top of the candle frames.
            </p>
          </div>
        )}
      </div>

      {/* Set Price Alert Widget */}
      <div className="bg-white rounded-xl border border-border-subtle p-5">
        <div className="flex items-center gap-2 text-gray-900 font-bold text-sm mb-3">
          <Bell className="w-4 h-4 text-amber-500" />
          <span>Real-time Price Alert</span>
        </div>

        <form onSubmit={handleSetAlert} className="flex gap-3">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-mono text-xs">$</span>
            <input
              type="number"
              step="any"
              value={alertPrice}
              onChange={(e) => setAlertPrice(e.target.value)}
              placeholder={`Alert price (Current: ${activeAsset.price})`}
              className="w-full pl-7 pr-3 py-2 bg-gray-50 border border-border-subtle focus:border-primary rounded-lg text-xs font-mono focus:outline-none placeholder:text-gray-400"
              required
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold rounded-lg font-sans transition-colors"
          >
            Set Alert
          </button>
        </form>

        {alertSuccess && (
          <div className="mt-3 p-2 bg-green-50 text-success-green border border-green-100 rounded-lg text-xs font-bold font-sans flex items-center gap-1.5">
            <Check className="w-4 h-4" />
            <span>Successfully configured alert for {activeAsset.symbol} at ${alertPrice}!</span>
          </div>
        )}
      </div>
    </div>
  );
};
