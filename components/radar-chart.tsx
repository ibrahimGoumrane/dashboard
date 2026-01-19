"use client";

import { useMemo, useState } from "react";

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
  color?: string;
  title?: string;
}

export function RadarChart({
  themes,
  color = "#3b82f6",
  title,
}: RadarChartProps) {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  const size = 300;
  const center = size / 2;
  const maxRadius = size / 2 - 55;
  const numPoints = themes.length;

  const points = useMemo(() => {
    return themes.map((theme, i) => {
      const angle = (Math.PI * 2 * i) / numPoints - Math.PI / 2;
      const radius = (theme.score / 10) * maxRadius;
      return {
        x: center + radius * Math.cos(angle),
        y: center + radius * Math.sin(angle),
        labelX: center + (maxRadius + 35) * Math.cos(angle),
        labelY: center + (maxRadius + 35) * Math.sin(angle),
        angle,
        ...theme,
      };
    });
  }, [themes, numPoints, maxRadius, center]);

  const pathData =
    points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x},${p.y}`).join(" ") +
    " Z";

  const gridLevels = [2, 4, 6, 8, 10];

  const getSeverityColor = (severite?: string) => {
    switch (severite) {
      case "excellent":
        return "#10b981";
      case "good":
        return "#3b82f6";
      case "warning":
        return "#f59e0b";
      case "critical":
        return "#ef4444";
      default:
        return color;
    }
  };

  return (
    <div className="flex flex-col items-center relative">
      {title && (
        <h3 className="text-base font-semibold mb-2 text-center">{title}</h3>
      )}
      <svg width={size} height={size} className="overflow-visible">
        <defs>
          <linearGradient
            id={`gradient-${color.replace("#", "")}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={color} stopOpacity="0.4" />
            <stop offset="100%" stopColor={color} stopOpacity="0.1" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Grid circles with gradient */}
        {gridLevels.map((value) => (
          <circle
            key={value}
            cx={center}
            cy={center}
            r={(value / 10) * maxRadius}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-muted-foreground/20"
            strokeDasharray={value === 10 ? "none" : "4,4"}
          />
        ))}

        {/* Grid lines to each theme point */}
        {points.map((point, i) => (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={center + maxRadius * Math.cos(point.angle)}
            y2={center + maxRadius * Math.sin(point.angle)}
            stroke="currentColor"
            strokeWidth="1"
            className="text-muted-foreground/15"
          />
        ))}

        {/* Data polygon with gradient fill */}
        <path
          d={pathData}
          fill={`url(#gradient-${color.replace("#", "")})`}
          stroke={color}
          strokeWidth="2.5"
          strokeLinejoin="round"
          filter="url(#glow)"
        />

        {/* Data points - interactive */}
        {points.map((point, i) => {
          const pointColor = point.color || getSeverityColor(point.severite);
          const isHovered = hoveredPoint === i;
          return (
            <g key={i}>
              {/* Outer glow on hover */}
              {isHovered && (
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="12"
                  fill={pointColor}
                  opacity="0.3"
                />
              )}
              <circle
                cx={point.x}
                cy={point.y}
                r={isHovered ? "7" : "5"}
                fill={pointColor}
                stroke="white"
                strokeWidth="2.5"
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setHoveredPoint(i)}
                onMouseLeave={() => setHoveredPoint(null)}
                style={{
                  filter: isHovered
                    ? "drop-shadow(0 0 6px " + pointColor + ")"
                    : "none",
                }}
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
              className={`text-xs font-medium transition-all duration-200 ${isHovered ? "fill-foreground font-bold" : "fill-muted-foreground"}`}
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
          className="absolute z-50 pointer-events-none animate-in fade-in-0 zoom-in-95 duration-150"
          style={{
            left: "50%",
            bottom: "-10px",
            transform: "translateX(-50%)",
          }}
        >
          <div
            className="bg-popover/95 backdrop-blur-md border border-border/50 rounded-xl shadow-2xl p-4 min-w-[280px] max-w-[320px]"
            style={{
              borderLeft: `4px solid ${points[hoveredPoint].color || getSeverityColor(points[hoveredPoint].severite)}`,
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-base">
                {points[hoveredPoint].name}
              </h4>
              <span
                className="text-sm font-bold px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: `${points[hoveredPoint].color || getSeverityColor(points[hoveredPoint].severite)}20`,
                  color:
                    points[hoveredPoint].color ||
                    getSeverityColor(points[hoveredPoint].severite),
                }}
              >
                {points[hoveredPoint].score.toFixed(1)}/10
              </span>
            </div>
            {points[hoveredPoint].interpretation && (
              <p className="text-sm text-foreground/80 mb-2 leading-relaxed">
                {points[hoveredPoint].interpretation}
              </p>
            )}
            {points[hoveredPoint].recommendation && (
              <div className="pt-2 border-t border-border/50">
                <p className="text-xs text-muted-foreground flex items-start gap-1.5">
                  <span className="text-amber-500 mt-0.5">💡</span>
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
