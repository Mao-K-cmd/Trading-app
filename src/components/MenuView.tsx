import React from 'react';
import { User, Shield, Radio, RefreshCw, LogOut, Coffee, ArrowUpRight, Check } from 'lucide-react';

interface MenuViewProps {
  simulationSpeed: 'paused' | 'normal' | 'rapid';
  onChangeSpeed: (speed: 'paused' | 'normal' | 'rapid') => void;
  onResetPrices: () => void;
  userEmail?: string;
}

export const MenuView: React.FC<MenuViewProps> = ({
  simulationSpeed,
  onChangeSpeed,
  onResetPrices,
  userEmail = 'mao.kubodera@gmail.com'
}) => {
  const [successReset, setSuccessReset] = React.useState(false);

  const handleReset = () => {
    onResetPrices();
    setSuccessReset(true);
    setTimeout(() => setSuccessReset(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Menu Header */}
      <div>
        <span className="text-[10px] text-gray-400 font-bold tracking-wider font-sans uppercase">SYSTEM HUB</span>
        <h2 className="text-xl font-bold font-sans text-gray-900 mt-0.5">Settings & Controls</h2>
      </div>

      {/* User Card Profile */}
      <div className="bg-white border border-border-subtle p-5 rounded-2xl shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-lg font-display uppercase">
          {userEmail.substring(0, 2)}
        </div>
        <div>
          <span className="text-[10px] text-gray-400 font-bold tracking-wider font-sans uppercase block">ACCOUNT VISITOR</span>
          <h3 className="font-sans font-bold text-sm text-gray-800">{userEmail}</h3>
          <p className="text-[11px] text-success-green font-mono flex items-center gap-1 mt-0.5">
            <Shield className="w-3.5 h-3.5" />
            Verified Sandbox Access
          </p>
        </div>
      </div>

      {/* Mock Portfolio Balance */}
      <div className="bg-gray-900 text-white p-5 rounded-2xl space-y-4 shadow-sm relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-5 pointer-events-none">
          <Coffee className="w-36 h-36" />
        </div>
        <div>
          <span className="text-[9px] text-gray-400 font-bold tracking-widest block font-sans">PORTFOLIO VALUE</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold font-mono">$24,500.00</span>
            <span className="text-xs font-semibold text-success-green font-mono flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" />
              +4.82%
            </span>
          </div>
          <span className="text-[10px] text-gray-400 font-sans block mt-1">Cash Balance: $5,230.15 • Asset Margin: $19,269.85</span>
        </div>
      </div>

      {/* Simulation Speed Regulator */}
      <div className="bg-white border border-border-subtle p-5 rounded-2xl space-y-3 shadow-xs">
        <div className="flex items-center gap-2 text-gray-900 font-bold text-sm">
          <Radio className="w-4 h-4 text-primary" />
          <span>Simulation Speed Engine</span>
        </div>
        <p className="text-xs text-gray-500 font-sans leading-relaxed">
          Control how quickly the background ticker price generator runs. Updates will flash stock price indexes in real-time.
        </p>

        <div className="grid grid-cols-3 gap-2 pt-1">
          {(['paused', 'normal', 'rapid'] as const).map((speed) => (
            <button
              key={speed}
              onClick={() => onChangeSpeed(speed)}
              className={`py-2 px-1 text-xs font-bold rounded-lg border text-center font-sans capitalize transition-all duration-150 ${
                simulationSpeed === speed
                  ? 'bg-primary text-white border-primary shadow-xs'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
              }`}
            >
              {speed === 'normal' ? 'Normal (3s)' : speed === 'rapid' ? 'Rapid (1s)' : 'Paused'}
            </button>
          ))}
        </div>
      </div>

      {/* Database & State Reset */}
      <div className="bg-white border border-border-subtle p-5 rounded-2xl space-y-3 shadow-xs">
        <div className="flex items-center gap-2 text-gray-900 font-bold text-sm">
          <RefreshCw className="w-4 h-4 text-amber-500" />
          <span>System Reset</span>
        </div>
        <p className="text-xs text-gray-500 font-sans leading-relaxed">
          Reset all market ticker indexes, price changes, and historical points back to the starting state defined in the static ledger.
        </p>
        <button
          onClick={handleReset}
          className="w-full py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 hover:text-gray-900 font-sans font-bold text-xs tracking-wider rounded-lg border border-border-subtle transition-colors uppercase flex items-center justify-center gap-2"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${successReset ? 'animate-spin' : ''}`} />
          {successReset ? 'Ledger Reinitialized!' : 'Reset Mock Ledger'}
        </button>
      </div>

      {/* Footnote */}
      <div className="text-center space-y-1 py-4">
        <p className="text-[10px] text-gray-400 font-mono">Markets App version 1.0.0 (TS + React 19)</p>
        <p className="text-[9px] text-gray-400 font-mono">Precision Analytical System • Secured Client Port 3000</p>
      </div>
    </div>
  );
};
