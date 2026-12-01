import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useReducedMotion } from 'framer-motion'

export type ChartPoint = {
  label: string
  observed?: number
  modeled?: number
  band?: [number, number]
}
const names: Record<string, string> = {
  observed: 'Observed',
  modeled: 'LSTM forecast',
  band: '±1 RMSE',
}
export default function TimeChart({
  points,
  unit,
  name,
  color,
  forecastStart,
}: {
  points: ChartPoint[]
  unit: string
  name: string
  color: string
  forecastStart?: string
}) {
  const reduced = useReducedMotion()
  const domain: [number | 'auto', number | 'auto'] =
    unit === 'mm' ? [0, 'auto'] : unit === '°' ? [0, 360] : ['auto', 'auto']
  return (
    <div
      className="chart-frame"
      role="group"
      aria-label={name + ' time series in ' + unit}
    >
      <div className="axis-name">
        {name} ({unit})
      </div>
      <div className="chart">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <ComposedChart
            data={points}
            margin={{ top: 10, right: 15, bottom: 4, left: 0 }}
          >
            <CartesianGrid
              vertical={false}
              stroke="var(--border)"
              strokeDasharray="4 5"
            />
            <XAxis
              dataKey="label"
              minTickGap={48}
              tick={{ fill: 'var(--muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              width={43}
              tick={{ fill: 'var(--muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              domain={domain}
            />
            <Tooltip
              contentStyle={{
                background: 'var(--panel)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                color: 'var(--text)',
              }}
              itemStyle={{ color: 'var(--text)' }}
              labelFormatter={(label) => label + ' WIB'}
              formatter={(value, key) => [
                Array.isArray(value)
                  ? value.map((n) => Number(n).toFixed(2)).join(' to ') +
                    ' ' +
                    unit
                  : Number(value).toFixed(1) + ' ' + unit,
                names[key] ?? key,
              ]}
            />
            {forecastStart && (
              <ReferenceLine
                x={forecastStart}
                stroke="var(--muted)"
                strokeDasharray="4 5"
              />
            )}
            {forecastStart && (
              <Area
                dataKey="band"
                type="linear"
                fill="var(--forecast)"
                fillOpacity=".16"
                stroke="none"
                isAnimationActive={false}
              />
            )}
            <Line
              connectNulls={false}
              dataKey="observed"
              type="linear"
              stroke={color}
              strokeWidth={2.5}
              dot={points.length === 1}
              isAnimationActive={!reduced}
              animationDuration={650}
            />
            {forecastStart && (
              <Line
                dataKey="modeled"
                type="linear"
                stroke="var(--forecast)"
                strokeWidth={2.5}
                strokeDasharray="6 5"
                dot={false}
                isAnimationActive={!reduced}
                animationDuration={650}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className="axis-caption">Station time (WIB)</div>
      <div className="legend">
        <span>
          <i style={{ background: color }} /> Observed
        </span>
        {forecastStart && (
          <>
            <span>
              <i className="dashed" /> LSTM forecast
            </span>
            <span>
              <i className="band" /> ±1 RMSE
            </span>
          </>
        )}
      </div>
    </div>
  )
}
