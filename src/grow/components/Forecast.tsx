import { useState } from 'react'
import { CloudRain } from 'lucide-react'
import { motion } from 'framer-motion'
import {
  clock,
  HOUR,
  sensors,
  stationIso,
  type getStation,
  type SensorKey,
} from '../data/mock'
import Section from './Section'
import TimeChart, { type ChartPoint } from './TimeChart'

export default function Forecast({
  data,
}: {
  data: ReturnType<typeof getStation>
}) {
  const [key, setKey] = useState<SensorKey>('rain')
  const sensor = sensors.find((item) => item.key === key)!
  const { forecast, history, latest } = data
  const total = forecast.values.reduce((sum, value) => sum + value, 0)
  const points: ChartPoint[] = history.map((reading) => ({
    label: clock(reading.ts),
    observed: reading[key],
  }))
  if (key === 'rain') {
    points[points.length - 1].modeled = latest.rain
    forecast.values.forEach((value, index) =>
      points.push({
        label: clock(
          stationIso(Date.parse(forecast.issued_at) + (index + 1) * HOUR),
        ),
        modeled: value,
        band: [Math.max(0, value - forecast.rmse), value + forecast.rmse],
      }),
    )
  }
  return (
    <Section
      id="forecast"
      label="WEATHER OUTLOOK"
      title="Six-hour rainfall forecast"
      description="The LSTM outlook pairs 24 h of observations with six hourly rainfall estimates."
    >
      <div className="forecast-grid">
        <article className="panel chart-panel">
          <div className="panel-head">
            <div>
              <span className="chip">LSTM MODEL</span>
              <h3>Observed and modeled weather</h3>
            </div>
          </div>
          <div
            className="parameter-tabs"
            role="group"
            aria-label="Forecast chart parameter"
          >
            {sensors.map((item) => (
              <button
                type="button"
                key={item.key}
                aria-pressed={item.key === key}
                onClick={() => setKey(item.key)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <motion.div key={key} initial={{ y: 5 }} animate={{ y: 0 }}>
            <TimeChart
              points={points}
              name={sensor.name}
              unit={sensor.unit}
              color={sensor.color}
              forecastStart={key === 'rain' ? clock(latest.ts) : undefined}
            />
          </motion.div>
          <p className="fineprint">
            {key === 'rain'
              ? 'Shaded range represents ±2.9569 mm (one RMSE), with a lower bound of 0 mm. This band is an error guide.'
              : 'The LSTM model forecasts rainfall. This view shows observed ' +
                sensor.name.toLowerCase() +
                ' only.'}
          </p>
        </article>
        <article className="panel outlook">
          <div className="outlook-top">
            <div>
              <span className="eyebrow">NEXT 6 HOURS</span>
              <h3>
                {total.toFixed(1)} <small>mm</small>
              </h3>
              <p>Total modeled rainfall</p>
            </div>
            <span className="sensor-icon">
              <CloudRain size={24} />
            </span>
          </div>
          <ul aria-label="Hourly LSTM rainfall forecast">
            {forecast.values.map((value, index) => (
              <li key={index}>
                <span>
                  +{index + 1} h{' '}
                  <small>
                    {clock(
                      stationIso(
                        Date.parse(forecast.issued_at) + (index + 1) * HOUR,
                      ),
                    )}
                  </small>
                </span>
                <span className="track">
                  <i
                    style={{ width: Math.min((value / 6) * 100, 100) + '%' }}
                  />
                </span>
                <strong>
                  {value.toFixed(1)} <small>mm</small>
                </strong>
              </li>
            ))}
          </ul>
          <p className="fineprint">
            Issued {clock(forecast.issued_at)} WIB · LSTM · ±2.9569 mm per hour
          </p>
        </article>
      </div>
    </Section>
  )
}
