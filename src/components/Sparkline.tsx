import React from 'react';

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  strokeColor?: string;
  strokeWidth?: number;
  interactive?: boolean;
  onHover?: (index: number | null) => void;
}

export const Sparkline: React.FC<SparklineProps> = ({
  data,
  width = 100,
  height = 40,
  strokeColor = '#089981',
  strokeWidth = 2,
  interactive = false,
  onHover
}) => {
  if (!data || data.length === 0) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min === 0 ? 1 : max - min;

  // Add small padding to prevent line from clipping at the boundaries
  const paddingY = height * 0.1;
  const usableHeight = height - paddingY * 2;

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    // Invert Y so higher value is physically higher up in the SVG
    const y = paddingY + usableHeight - ((val - min) / range) * usableHeight;
    return { x, y, value: val };
  });

  // Create path string
  const pathData = points
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(' ');

  // Create closed path for the gradient area under the curve
  const areaData = `${pathData} L ${width} ${height} L 0 ${height} Z`;

  // Unique ID for the gradient to prevent conflicts
  const gradientId = React.useMemo(() => `sparkline-gradient-${Math.random().toString(36).substr(2, 9)}`, []);

  return (
    <div className="relative" style={{ width, height }}>
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="overflow-visible"
        onMouseLeave={interactive && onHover ? () => onHover(null) : undefined}
        onMouseMove={
          interactive && onHover
            ? (e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const mouseX = e.clientX - rect.left;
                const ratio = mouseX / rect.width;
                const index = Math.min(
                  data.length - 1,
                  Math.max(0, Math.round(ratio * (data.length - 1)))
                );
                onHover(index);
              }
            : undefined
        }
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity={0.15} />
            <stop offset="100%" stopColor={strokeColor} stopOpacity={0.0} />
          </linearGradient>
        </defs>

        {/* Gradient Fill under Sparkline */}
        <path d={areaData} fill={`url(#${gradientId})`} />

        {/* Sparkline Curve */}
        <path
          d={pathData}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
