import { Radio } from 'lucide-react'
import { clock, sensors, stationStatus, type getStation } from '../data/mock'
import Section from './Section'
import SensorCard from './SensorCard'

export default function Monitoring({
  data,
}: {
  data: ReturnType<typeof getStation>
}) {
  return (
    <Section
      id="monitoring"
      label="FIELD TELEMETRY"
      title="Live monitoring"
      description="GROW-01 weather station · South Sumatra, Indonesia"
      action={
        <span className="update">
          <Radio size={16} /> Last update{' '}
          <span>· {clock(data.latest.ts)} WIB</span>
        </span>
      }
    >
      <div className="sensor-grid">
        {sensors.map((sensor) => (
          <SensorCard
            key={sensor.key}
            sensor={sensor}
            latest={data.latest}
            history={data.history}
            age={data.ages[sensor.key] ?? 0}
          />
        ))}
      </div>
      <p className="fineprint">
        24 h trends · Refreshes every 5 s ·{' '}
        {
          sensors.filter(
            (sensor) => stationStatus(data.ages[sensor.key] ?? 0) === 'Online',
          ).length
        }{' '}
        of 8 sensors online
      </p>
    </Section>
  )
}
