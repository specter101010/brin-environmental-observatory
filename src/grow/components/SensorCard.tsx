import {
  Thermometer,
  Droplets,
  Gauge,
  CloudRain,
  Sprout,
  Wind,
  Compass,
  Waves,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { direction, sensors, stationStatus, type Reading } from '../data/mock'

const icons = {
  temp: Thermometer,
  hum: Droplets,
  pres: Gauge,
  rain: CloudRain,
  soil: Sprout,
  wind: Wind,
  wind_dir: Compass,
  flow: Waves,
}
type Sensor = (typeof sensors)[number]

function Sparkline({
  values,
  color,
  label,
}: {
  values: number[]
  color: string
  label: string
}) {
  const min = Math.min(...values),
    span = Math.max(...values) - min || 1
  const points = values.map((n, i) => [
    (i * 160) / (values.length - 1),
    31 - ((n - min) / span) * 25,
  ])
  const line = points
    .map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + y)
    .join(' ')
  return (
    <svg
      className="sparkline"
      viewBox="0 0 160 38"
      preserveAspectRatio="none"
      role="img"
      aria-label={label}
    >
      <path d={line + 'L160 38H0Z'} fill={color} opacity=".11" />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
export default function SensorCard({
  sensor,
  latest,
  history,
  age,
}: {
  sensor: Sensor
  latest: Reading
  history: Reading[]
  age: number
}) {
  const { key, name, unit, color, digits } = sensor
  const Icon = icons[key]
  const value = latest[key]
  const previous = history.at(-2)?.[key] ?? value
  const delta =
    key === 'wind_dir'
      ? ((value - previous + 540) % 360) - 180
      : value - previous
  const status = stationStatus(age)
  const Trend = delta > 0 ? ArrowUpRight : delta < 0 ? ArrowDownRight : Minus
  return (
    <article className="sensor-card panel">
      <div className="sensor-top">
        <span className="sensor-icon" style={{ color }}>
          <Icon size={19} />
        </span>
        <span
          className={'status ' + status.toLowerCase()}
          title={
            status === 'Online'
              ? 'Sensor is reporting'
              : 'Last reading ' + age + ' seconds ago. Check power and signal.'
          }
        >
          <i />
          {status}
        </span>
      </div>
      <h3>{name}</h3>
      <div className="sensor-number">
        {value.toFixed(digits)}{' '}
        <span>
          {unit}
          {key === 'wind_dir' ? ' ' + direction(value) : ''}
        </span>
      </div>
      {key === 'wind_dir' && (
        <div
          className="compass"
          role="img"
          aria-label={
            'Wind from ' +
            direction(value) +
            ' at ' +
            latest.wind.toFixed(1) +
            ' meters per second'
          }
        >
          <span>N</span>
          <motion.div
            className="compass-needle"
            initial={false}
            animate={{ rotate: value }}
            transition={{ type: 'spring', stiffness: 80, damping: 12 }}
          />
        </div>
      )}
      <Sparkline
        values={history.map((reading) => reading[key])}
        color={color}
        label={name + ' over the last 24 h, in ' + unit}
      />
      <div className="sensor-bottom">
        <span>
          <Trend size={14} />
          {delta > 0 ? '+' : ''}
          {delta.toFixed(digits)} {unit}
        </span>
        <span>vs. previous hour</span>
      </div>
    </article>
  )
}
