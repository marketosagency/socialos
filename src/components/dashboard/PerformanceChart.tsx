import React, { useMemo, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  SegmentedControl,
} from '@/src/components/ui';
import type { TimeframeKey, TrendPoint } from '@/src/types/socialos';

export interface PerformanceChartProps {
  series: Record<TimeframeKey, TrendPoint[]>;
}

type MetricKey = 'impressions' | 'engagements';

function formatCompactNumber(num: number): string {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(num >= 10000 ? 1 : 1)}K`;
  }
  return num.toLocaleString();
}

export function PerformanceChart({ series }: PerformanceChartProps) {
  const [timeframe, setTimeframe] = useState<TimeframeKey>('30d');
  const [metric, setMetric] = useState<MetricKey>('impressions');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const points = series[timeframe] ?? series['30d'];

  const chartGeometry = useMemo(() => {
    const width = 680;
    const height = 220;
    const padLeft = 46;
    const padRight = 18;
    const padTop = 18;
    const padBottom = 30;
    const innerW = width - padLeft - padRight;
    const innerH = height - padTop - padBottom;

    const values = points.map((p) => p[metric]);
    const maxVal = Math.max(...values, 1);
    const minVal = Math.min(...values, 0);
    const paddedMax = maxVal * 1.12;
    const paddedMin = Math.max(0, minVal * 0.8);
    const span = Math.max(paddedMax - paddedMin, 1);

    const coords = points.map((p, idx) => {
      const x =
        points.length === 1
          ? padLeft + innerW / 2
          : padLeft + (idx / (points.length - 1)) * innerW;
      const y = padTop + innerH - ((p[metric] - paddedMin) / span) * innerH;
      return { x, y, point: p, value: p[metric] };
    });

    const linePath = coords
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');

    const areaPath =
      coords.length > 0
        ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(
            padTop + innerH
          ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`
        : '';

    const yTicks = [0, 0.5, 1].map((ratio) => {
      const value = Math.round(paddedMin + span * (1 - ratio));
      const y = padTop + innerH * ratio;
      return { value, y };
    });

    return { width, height, padTop, innerH, coords, linePath, areaPath, yTicks };
  }, [points, metric]);

  const activePoint =
    hoverIdx !== null && chartGeometry.coords[hoverIdx]
      ? chartGeometry.coords[hoverIdx]
      : chartGeometry.coords[chartGeometry.coords.length - 1];

  const totalForPeriod = useMemo(
    () => points.reduce((sum, item) => sum + item[metric], 0),
    [points, metric]
  );

  return (
    <Card>
      <CardHeader className="flex-col sm:flex-row sm:items-center">
        <div>
          <CardTitle>Audience Reach &amp; Engagement</CardTitle>
          <CardDescription>
            Sample workspace trend · {timeframe.toUpperCase()} window
          </CardDescription>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl<MetricKey>
            ariaLabel="Chart metric"
            value={metric}
            onChange={setMetric}
            options={[
              { value: 'impressions', label: 'Impressions' },
              { value: 'engagements', label: 'Engagements' },
            ]}
          />
          <SegmentedControl<TimeframeKey>
            ariaLabel="Timeframe"
            value={timeframe}
            onChange={setTimeframe}
            options={[
              { value: '7d', label: '7D' },
              { value: '30d', label: '30D' },
              { value: '90d', label: '90D' },
            ]}
          />
        </div>
      </CardHeader>

      <CardContent className="pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {totalForPeriod.toLocaleString()}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Total {metric} ({timeframe})
            </span>
          </div>

          {activePoint && (
            <div className="text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
              {activePoint.point.label} · {activePoint.value.toLocaleString()} {metric}
            </div>
          )}
        </div>

        <div className="w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
            className="w-full h-auto block"
            role="img"
            aria-label={`Line chart showing ${metric} over ${timeframe}`}
            onMouseLeave={() => setHoverIdx(null)}
          >
            <defs>
              <linearGradient id="socialosAreaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            {chartGeometry.yTicks.map((tick, idx) => (
              <g key={idx}>
                <line
                  x1={46}
                  y1={tick.y}
                  x2={chartGeometry.width - 18}
                  y2={tick.y}
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <text
                  x={38}
                  y={tick.y + 4}
                  textAnchor="end"
                  className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono tabular-nums"
                >
                  {formatCompactNumber(tick.value)}
                </text>
              </g>
            ))}

            {/* Area fill */}
            {chartGeometry.areaPath && (
              <path d={chartGeometry.areaPath} fill="url(#socialosAreaFill)" />
            )}

            {/* Main line */}
            {chartGeometry.linePath && (
              <path
                d={chartGeometry.linePath}
                fill="none"
                stroke="#7C3AED"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Hover vertical guide */}
            {activePoint && hoverIdx !== null && (
              <line
                x1={activePoint.x}
                y1={chartGeometry.padTop}
                x2={activePoint.x}
                y2={chartGeometry.padTop + chartGeometry.innerH}
                className="stroke-violet-400/60 dark:stroke-violet-500/50"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            )}

            {/* Data points & hit zones */}
            {chartGeometry.coords.map((c, idx) => {
              const isHovered = hoverIdx === idx;
              return (
                <g key={c.point.label}>
                  <text
                    x={c.x}
                    y={chartGeometry.height - 8}
                    textAnchor="middle"
                    className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono"
                  >
                    {c.point.label}
                  </text>
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={isHovered ? 5 : 3.2}
                    className={
                      isHovered
                        ? 'fill-violet-600 stroke-white dark:stroke-[#111827]'
                        : 'fill-white dark:fill-[#111827] stroke-violet-600'
                    }
                    strokeWidth="2"
                  />
                  <rect
                    x={c.x - 36}
                    y={0}
                    width={72}
                    height={chartGeometry.height}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoverIdx(idx)}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </CardContent>
    </Card>
  );
}
