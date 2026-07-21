import React, { useState, useMemo } from 'react';
import { Asset } from '../types';

interface InteractiveChartProps {
  asset: Asset;
  color?: string;
}

export const InteractiveChart: React.FC<InteractiveChartProps> = ({
  asset,
  color = '#089981'
}) => {
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '1Y' | 'ALL'>('1D');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Generate synthetic larger datasets for longer timeframes so it looks realistic!
  const dataPoints = useMemo(() => {
    const baseHistory = asset.history;
    let multiplier = 1;
    let len = baseHistory.length;

    switch (timeframe) {
      case '1D':
        return baseHistory; // original 8-12 points
      case '1W':
        multiplier = 3;
        len = 24;
        break;
      case '1M':
        multiplier = 6;
        len = 30;
        break;
      case '1Y':
        multiplier = 12;
        len = 60;
        break;
      case 'ALL':
        multiplier = 20;
        len = 90;
        break;
    }

    // Seeded random walk generator based on the asset symbol and price
    const seed = asset.symbol.charCodeAt(0) + asset.symbol.charCodeAt(1);
    let current = asset.price * 0.9;
    const result: number[] = [];
    
    for (let i = 0; i < len; i++) {
      const angle = (i / len) * Math.PI * 2;
      const wave = Math.sin(angle * 1.5 + seed) * (asset.price * 0.05);
      const trend = (i / len) * (asset.price * 0.1) * (asset.change > 0 ? 1 : -1);
      const noise = (Math.sin(i * seed * 13) * 0.5) * (asset.price * 0.02);
      const val = current + wave + trend + noise;
      result.push(Number(val.toFixed(asset.type === 'FOREX' ? 4 : 2)));
    }
    // Set final point to current price
    result[result.length - 1] = asset.price;
    return result;
  }, [asset, timeframe]);

  const min = Math.min(...dataPoints);
  const max = Math.max(...dataPoints);
  const range = max - min === 0 ? 1 : max - min;

  // Render variables
  const width = 600;
  const height = 240;
  const paddingX = 20;
  const paddingY = 25;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  // Compute precise SVG points
  const points = useMemo(() => {
    return dataPoints.map((val, i) => {
      const x = paddingX + (i / (dataPoints.length - 1)) * chartWidth;
      const y = paddingY + chartHeight - ((val - min) / range) * chartHeight;
      return { x, y, value: val };
    });
  }, [dataPoints, min, max, range, chartWidth, chartHeight]);

  // Create path strings
  const pathData = useMemo(() => {
    return points
      .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
      .join(' ');
  }, [points]);

  const areaData = useMemo(() => {
    return `${pathData} L ${width - paddingX} ${height - paddingY} L ${paddingX} ${height - paddingY} Z`;
  }, [pathData]);

  // Handle interaction
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const ratio = (mouseX - (paddingX / width) * rect.width) / ((chartWidth / width) * rect.width);
    const index = Math.min(
      dataPoints.length - 1,
      Math.max(0, Math.round(ratio * (dataPoints.length - 1)))
    );
    setHoveredIdx(index);
  };

  const hoveredPoint = hoveredIdx !== null ? points[hoveredIdx] : null;

  // Formatting helper
  const formatVal = (val: number) => {
    if (asset.type === 'FOREX') return val.toFixed(4);
    if (val >= 1000) return val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return val.toFixed(2);
  };

  // Grid lines
  const gridLines = useMemo(() => {
    const steps = 4;
    return Array.from({ length: steps }).map((_, i) => {
      const val = min + (range / (steps - 1)) * i;
      const y = paddingY + chartHeight - (i / (steps - 1)) * chartHeight;
      return { y, value: val };
    });
  }, [min, max, range, chartHeight]);

  const isUp = asset.change >= 0;
  const themeColor = isUp ? '#089981' : '#F23645';

  return (
    <div className="bg-white border border-border-subtle rounded-xl p-5 flex flex-col gap-4">
      {/* Chart Header */}
      <div className="flex justify-between items-end">
        <div>
          <span className="text-xs font-semibold text-gray-400 tracking-wider font-display">{timeframe} PERFORMANCE</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-bold font-mono text-gray-900 tracking-tight">
              ${hoveredPoint ? formatVal(hoveredPoint.value) : formatVal(asset.price)}
            </span>
            <span className={`text-sm font-semibold font-mono ${isUp ? 'text-success-green' : 'text-danger-red'}`}>
              {isUp ? '+' : ''}{asset.change.toFixed(2)}%
            </span>
          </div>
          <span className="text-xs text-gray-400 block font-mono">
            {hoveredIdx !== null ? `Time index: ${hoveredIdx + 1} of ${dataPoints.length}` : 'Real-time Price Feed'}
          </span>
        </div>

        {/* Timeframe Selectors */}
        <div className="flex gap-1.5 bg-gray-50 p-1 rounded-lg border border-gray-100">
          {(['1D', '1W', '1M', '1Y', 'ALL'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => {
                setTimeframe(tf);
                setHoveredIdx(null);
              }}
              className={`px-3 py-1 text-xs font-bold rounded-md font-sans transition-all duration-150 ${
                timeframe === tf
                  ? 'bg-white shadow-xs text-primary font-bold border border-gray-200/50'
                  : 'text-gray-400 hover:text-gray-800'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas Area */}
      <div className="relative w-full overflow-hidden" style={{ height }}>
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          className="overflow-visible select-none cursor-crosshair"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={themeColor} stopOpacity={0.2} />
              <stop offset="100%" stopColor={themeColor} stopOpacity={0.0} />
            </linearGradient>
          </defs>

          {/* Grid Lines */}
          {gridLines.map((line, i) => (
            <g key={i}>
              <line
                x1={paddingX}
                y1={line.y}
                x2={width - paddingX}
                y2={line.y}
                stroke="#E0E3EB"
                strokeWidth={1}
                strokeDasharray="4 4"
              />
              <text
                x={width - paddingX + 5}
                y={line.y + 3}
                fill="#8E92A5"
                fontSize="9"
                fontFamily="JetBrains Mono"
                textAnchor="start"
              >
                ${formatVal(line.value)}
              </text>
            </g>
          ))}

          {/* Gradient Fill Area */}
          <path d={areaData} fill="url(#chart-area-grad)" />

          {/* Main Stock Path line */}
          <path
            d={pathData}
            fill="none"
            stroke={themeColor}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Vertical tracking cursor line */}
          {hoveredPoint && (
            <g>
              <line
                x1={hoveredPoint.x}
                y1={paddingY}
                x2={hoveredPoint.x}
                y2={height - paddingY}
                stroke="#737687"
                strokeWidth={1.5}
                strokeDasharray="3 3"
              />
              {/* Highlight Circle on the line */}
              <circle
                cx={hoveredPoint.x}
                cy={hoveredPoint.y}
                r={6}
                fill={themeColor}
                stroke="#ffffff"
                strokeWidth={2}
                className="shadow-sm"
              />
              <circle
                cx={hoveredPoint.x}
                cy={hoveredPoint.y}
                r={12}
                fill={themeColor}
                fillOpacity={0.15}
              />
            </g>
          )}
        </svg>

        {/* Floating precise coordinate details when hovering */}
        {hoveredPoint && (
          <div
            className="absolute bg-gray-900/95 backdrop-blur-xs text-white text-xs px-2.5 py-1.5 rounded-lg shadow-lg pointer-events-none border border-gray-800 transition-all duration-75 flex flex-col gap-0.5"
            style={{
              left: Math.min(width - 120, Math.max(10, hoveredPoint.x - 55)),
              top: Math.max(5, hoveredPoint.y - 65)
            }}
          >
            <span className="font-sans font-medium text-gray-400 text-[10px]">INDEX {hoveredIdx}</span>
            <span className="font-mono font-bold text-sm text-white">${formatVal(hoveredPoint.value)}</span>
          </div>
        )}
      </div>

      {/* Basic Metrics panel */}
      <div className="grid grid-cols-4 gap-4 border-t border-border-subtle pt-4 text-center">
        <div>
          <span className="text-[10px] text-gray-400 font-semibold tracking-wider font-display uppercase block">Vol</span>
          <span className="text-xs font-mono font-bold text-gray-700">{asset.volume}</span>
        </div>
        <div>
          <span className="text-[10px] text-gray-400 font-semibold tracking-wider font-display uppercase block">High</span>
          <span className="text-xs font-mono font-bold text-gray-700">${formatVal(asset.high)}</span>
        </div>
        <div>
          <span className="text-[10px] text-gray-400 font-semibold tracking-wider font-display uppercase block">Low</span>
          <span className="text-xs font-mono font-bold text-gray-700">${formatVal(asset.low)}</span>
        </div>
        <div>
          <span className="text-[10px] text-gray-400 font-semibold tracking-wider font-display uppercase block">Open</span>
          <span className="text-xs font-mono font-bold text-gray-700">${formatVal(asset.open)}</span>
        </div>
      </div>
    </div>
  );
};
