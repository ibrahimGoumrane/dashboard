"use client";

import { useMemo, useState, useId } from "react";

interface ThemeData {
  id: string;
  name: string;
  score: number;
  interpretation?: string;
  recommendation?: string;
  color?: string;
  severite?: "excellent" | "good" | "warning" | "critical";
}

interface RadarChartProps {
  themes: ThemeData[];
  color?: string; // Global default color
  title?: string;
}

export function RadarChart({
  themes,
  color = "#3b82f6",
  title,
}: RadarChartProps) {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const chartId = useId(); // Generate unique ID to prevent gradient conflicts

  const size = 300;
  const center = size / 2;
  const maxRadius = size / 2 - 55;
  const numPoints = themes.length;

  // Helper to determine color based on props OR score
  const resolveColor = (theme: ThemeData) => {
    // 1. Use explicit color if provided
    if (theme.color) return theme.color;

    // 2. Use explicit severity if provided
    if (theme.severite) {
      switch (theme.severite) {
        case "excellent":
        case "good":
          return "#10b981"; // green
        case "warning":
          return "#f59e0b"; // amber
        case "critical":
          return "#ef4444"; // red
      }
    }

    // 3. Fallback: Calculate based on score (The logic you pasted at the end)
    if (theme.score >= 7.5) return "#10b981"; // green
    if (theme.score >= 5) return "#f59e0b"; // amber
    return "#ef4444"; // red
  };

  const points = useMemo(() => {
    return themes.map((theme, i) => {
      const angle = (Math.PI * 2 * i) / numPoints - Math.PI / 2;
      const radius = (theme.score / 10) * maxRadius;
      
      // Resolve the specific color for this point immediately
      const pointColor = resolveColor(theme);

      return {
        x: center + radius * Math.cos(angle),
        y: center + radius * Math.sin(angle),
        labelX: center + (maxRadius + 35) * Math.cos(angle),
        labelY: center + (maxRadius + 35) * Math.sin(angle),
        angle,
        pointColor, // Store the resolved color
        ...theme,
      };
    });
  }, [themes, numPoints, maxRadius, center]);

  const pathData =
    points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x},${p.y}`).join(" ") +
    " Z";

  const gridLevels = [2, 4, 6, 8, 10];

  return (
    <div className="flex flex-col items-center relative">
      {title && (
        <h3 className="text-base font-semibold mb-2 text-center">{title}</h3>
      )}
      <svg width={size} height={size} className="overflow-visible">
        <defs>
          {/* Main Global Chart Gradient */}
          <radialGradient
            id={`gradient-${chartId}-main`}
            cx="50%"
            cy="50%"
            r="70%"
          >
            <stop offset="0%" stopColor={color} stopOpacity="0.6" />
            <stop offset="50%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.05" />
          </radialGradient>

          {/* Dynamic Gradients for each point based on their resolved color */}
          {points.map((point, i) => (
             <radialGradient key={i} id={`gradient-${chartId}-${i}`} cx="50%" cy="50%" r="50%">
               <stop offset="0%" stopColor={point.pointColor} stopOpacity="0.8" />
               <stop offset="100%" stopColor={point.pointColor} stopOpacity="0.3" />
             </radialGradient>
          ))}

          {/* Enhanced glow effect */}
          <filter id={`glow-${chartId}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Shimmer effect */}
          <filter id={`shimmer-${chartId}`}>
            <feGaussianBlur stdDeviation="1" result="coloredBlur" />
            <feOffset dx="1" dy="1" result="offset" in="coloredBlur" />
            <feMerge>
              <feMergeNode in="offset" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Line Gradient */}
           <linearGradient
            id={`line-gradient-${chartId}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.2" />
          </linearGradient>

          {/* Grid Gradient */}
          <linearGradient
            id={`grid-gradient-${chartId}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Grid circles */}
        {gridLevels.map((value) => (
          <circle
            key={value}
            cx={center}
            cy={center}
            r={(value / 10) * maxRadius}
            fill="none"
            stroke={value === 10 ? `url(#grid-gradient-${chartId})` : "currentColor"}
            strokeWidth={value === 10 ? "2" : "1"}
            className={
              value === 10 ? "text-primary/30" : "text-muted-foreground/15"
            }
            strokeDasharray={value === 10 ? "none" : "3,6"}
            opacity={value === 10 ? 0.6 : 0.4}
          />
        ))}

        {/* Grid lines */}
        {points.map((point, i) => (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={center + maxRadius * Math.cos(point.angle)}
            y2={center + maxRadius * Math.sin(point.angle)}
            stroke={`url(#line-gradient-${chartId})`}
            strokeWidth="1.5"
            opacity="0.3"
          />
        ))}

        {/* Data polygon */}
        <path
          d={pathData}
          fill={`url(#gradient-${chartId}-main)`}
          stroke={color}
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          filter={`url(#glow-${chartId})`}
          style={{
            // Note: SVG doesn't support CSS 'background', handled via fill above
            // but we can keep dropshadows here if needed
          }}
        />

        {/* Data points */}
        {points.map((point, i) => {
          const isHovered = hoveredPoint === i;
          return (
            <g key={i}>
              {/* Pulse effect on hover */}
              {isHovered && (
                <>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="16"
                    fill={point.pointColor}
                    opacity="0.2"
                  >
                    <animate
                      attributeName="r"
                      values="16;20;16"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.2;0.1;0.2"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="12"
                    fill={`url(#gradient-${chartId}-${i})`}
                    opacity="0.4"
                  />
                </>
              )}
              
              {/* Main point */}
              <circle
                cx={point.x}
                cy={point.y}
                r={isHovered ? "8" : "6"}
                fill={`url(#gradient-${chartId}-${i})`}
                stroke="white"
                strokeWidth={isHovered ? "3" : "2.5"}
                className="cursor-pointer transition-all duration-300"
                onMouseEnter={() => setHoveredPoint(i)}
                onMouseLeave={() => setHoveredPoint(null)}
                filter={isHovered ? `url(#shimmer-${chartId})` : "none"}
                style={{
                  filter: isHovered
                    ? `drop-shadow(0 0 8px ${point.pointColor}) drop-shadow(0 0 16px ${point.pointColor}40)`
                    : "drop-shadow(0 2px 4px #00000020)",
                  transform: isHovered ? "scale(1.1)" : "scale(1)",
                  transformOrigin: `${point.x}px ${point.y}px`,
                }}
              />
              
              {/* Inner highlight */}
              <circle
                cx={point.x}
                cy={point.y}
                r={isHovered ? "3" : "2"}
                fill="white"
                opacity={isHovered ? "0.8" : "0.6"}
                className="pointer-events-none transition-all duration-300"
              />
            </g>
          );
        })}

        {/* Labels */}
        {points.map((point, i) => {
          const textAnchor =
            point.labelX > center + 5
              ? "start"
              : point.labelX < center - 5
                ? "end"
                : "middle";
          const isHovered = hoveredPoint === i;

          return (
            <text
              key={i}
              x={point.labelX}
              y={point.labelY}
              textAnchor={textAnchor}
              dominantBaseline="middle"
              className={`text-xs font-medium transition-all duration-200 ${
                isHovered ? "fill-foreground font-bold" : "fill-muted-foreground"
              }`}
              onMouseEnter={() => setHoveredPoint(i)}
              onMouseLeave={() => setHoveredPoint(null)}
              style={{ cursor: "pointer" }}
            >
              {point.name}
            </text>
          );
        })}

        {/* Center score labels */}
        {gridLevels.map((value) => (
          <text
            key={value}
            x={center}
            y={center - (value / 10) * maxRadius}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-[10px] fill-muted-foreground/60"
            dy="-4"
          >
            {value}
          </text>
        ))}
      </svg>

      {/* Tooltip */}
      {hoveredPoint !== null && points[hoveredPoint] && (
        <div
          className="absolute z-50 pointer-events-none animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-2 duration-200"
          style={{
            left: "50%",
            bottom: "-20px",
            transform: "translateX(-50%)",
          }}
        >
          <div
            className="bg-popover/95 backdrop-blur-md border border-border/50 rounded-xl shadow-2xl p-8 min-w-[400px] max-w-[500px]"
            style={{
              borderLeft: `4px solid ${points[hoveredPoint].pointColor}`,
            }}
          >
            <div className="flex items-center justify-between mb-5">
              <h4 className="font-bold text-2xl">
                {points[hoveredPoint].name}
              </h4>
              <span
                className="text-lg font-bold px-4 py-2.5 rounded-full"
                style={{
                  backgroundColor: `${points[hoveredPoint].pointColor}20`,
                  color: points[hoveredPoint].pointColor,
                }}
              >
                {points[hoveredPoint].score.toFixed(1)}/10
              </span>
            </div>
            {points[hoveredPoint].interpretation && (
              <p className="text-lg text-foreground/80 mb-4 leading-relaxed">
                {points[hoveredPoint].interpretation}
              </p>
            )}
            {points[hoveredPoint].recommendation && (
              <div className="pt-4 border-t border-border/50">
                <p className="text-base text-muted-foreground flex items-start gap-3">
                  <span className="text-amber-500 mt-0.5 text-lg">💡</span>
                  <span>{points[hoveredPoint].recommendation}</span>
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}