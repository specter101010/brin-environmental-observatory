export const RMSE = 2.9569
export const HOUR = 3_600_000
export const FIRST_DAY = '2025-09-10'
export const LAST_DAY = '2026-03-29'
export const STATION_TIME = new Date('2026-03-29T10:00:00+07:00').getTime()
export const sensors = [
  {
    key: 'temp',
    name: 'Air temperature',
    unit: '°C',
    color: '#b97029',
    digits: 1,
  },
  { key: 'hum', name: 'Air humidity', unit: '%', color: '#227e9d', digits: 1 },
  {
    key: 'pres',
    name: 'Atmospheric pressure',
    unit: 'hPa',
    color: '#5275a4',
    digits: 1,
  },
  { key: 'rain', name: 'Rainfall', unit: 'mm', color: '#2478ba', digits: 1 },
  {
    key: 'soil',
    name: 'Soil moisture',
    unit: '%',
    color: '#378363',
    digits: 1,
  },
  { key: 'wind', name: 'Wind speed', unit: 'm/s', color: '#337e80', digits: 1 },
  {
    key: 'wind_dir',
    name: 'Wind direction',
    unit: '°',
    color: '#7564a6',
    digits: 0,
  },
  {
    key: 'flow',
    name: 'Water discharge',
    unit: 'L/s',
    color: '#237f92',
    digits: 1,
  },
] as const
export type SensorKey = (typeof sensors)[number]['key']
export type Reading = { ts: string } & Record<SensorKey, number>

export function stationIso(time: number) {
  return new Date(time + 7 * HOUR).toISOString().slice(0, 19) + '+07:00'
}
export const clock = (time: string) => time.slice(11, 16)
export const direction = (degrees: number) =>
  ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(degrees / 45) % 8]
const round = (number: number) => Math.round(number * 10) / 10
function reading(time: number): Reading {
  const ts = stationIso(time)
  const hour = Number(ts.slice(11, 13)) + Number(ts.slice(14, 16)) / 60
  const day = Math.floor((time + 7 * HOUR) / (24 * HOUR))
  const sun = Math.cos(((hour - 14) * Math.PI) / 12)
  const storm = Math.max(0, Math.sin(day * 1.61) + 0.38)
  const pulse = Math.exp(-((hour - (15 + Math.sin(day) * 3)) ** 2) / 9)
  const morning = Math.exp(-((hour - 9.8) ** 2) / 3)
  const rain = Math.max(
    0,
    storm * pulse * 7 +
      morning * (ts.slice(0, 10) === LAST_DAY ? 1.4 : storm) -
      0.22,
  )
  return {
    ts,
    temp: round(27.9 + 3.1 * sun - rain * 0.28 + 0.42 * Math.sin(day)),
    hum: round(84 - 10 * sun + rain * 1.05),
    pres: round(
      1009.7 + 1.25 * Math.cos((hour * Math.PI) / 6) + Math.sin(day * 0.7),
    ),
    rain: round(rain),
    soil: round(
      71.2 + 1.5 * Math.sin(day * 0.29) + storm * pulse * 2 - sun * 0.7,
    ),
    wind: round(
      1.8 + 0.7 * sun + storm * pulse * 1.9 + 0.45 * Math.sin(hour * 1.7 + day),
    ),
    wind_dir: Math.round(
      227 +
        26 * Math.sin(hour * 0.39 + day * 0.83) +
        10 * Math.cos(hour * 0.61),
    ),
    flow: round(
      13.9 +
        1.32 * storm * Math.exp(-((hour - 18) ** 2) / 20) +
        Math.sin(day * 0.65),
    ),
  }
}
const start = Date.parse(FIRST_DAY + 'T00:00:00+07:00')
const unavailable = new Set<number>()
// Reproduce a plausible archive with intermittent outages and exactly 4,041 hourly records.
for (
  let index = 0;
  unavailable.size < Math.round((STATION_TIME - start) / HOUR) + 1 - 4041;
  index++
) {
  unavailable.add(13 + ((index * 37) % 4700))
}
export const archive = Array.from(
  { length: Math.round((STATION_TIME - start) / HOUR) + 1 },
  (_, index) => index,
)
  .filter((index) => !unavailable.has(index))
  .map((index) => reading(start + index * HOUR))
const demoStarted = Date.now()
export function getStation() {
  const elapsed = Math.floor((Date.now() - demoStarted) / 5000) * 5000
  const time = STATION_TIME + elapsed
  const latest = reading(time)
  latest.temp = round(latest.temp + 0.16 * Math.sin(elapsed / 17000))
  latest.wind = round(latest.wind + 0.24 * Math.sin(elapsed / 13000))
  latest.wind_dir += Math.round(5 * Math.sin(elapsed / 17000))
  // The demo discharge sensor reports late every three minutes.
  const cycle = (elapsed / 1000) % 180
  const flowAge = cycle < 100 ? 38 + cycle : cycle % 5
  latest.flow = reading(time - flowAge * 1000).flow
  const history = Array.from({ length: 24 }, (_, index) =>
    index === 23 ? latest : reading(time - (23 - index) * HOUR),
  )
  const phase = elapsed / 180000
  const values = [1.1, 2.4, 3.8, 4, 3.1, 2.2].map((value, index) =>
    round(value + 0.23 * Math.sin(phase) * Math.sin(index + 0.5)),
  )
  return {
    latest,
    history,
    forecast: { issued_at: latest.ts, horizon_h: 6, values, rmse: RMSE },
    ages: { flow: flowAge } as Partial<Record<SensorKey, number>>,
  }
}
export function stationStatus(age: number) {
  if (age >= 120) return 'Offline'
  if (age >= 25) return 'Delayed'
  return 'Online'
}
export const validation = {
  temp: { sensor: 28.9, nasa: 29.6 },
  hum: { sensor: 82.1, nasa: 80.4 },
  rain: { sensor: 6.8, nasa: 4.5 },
  wind: { sensor: 2.6, nasa: 3.4 },
}
