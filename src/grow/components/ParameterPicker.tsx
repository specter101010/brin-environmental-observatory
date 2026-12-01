import { sensors, type SensorKey } from '../data/mock'
export default function ParameterPicker({
  value,
  onChange,
}: {
  value: SensorKey
  onChange: (value: SensorKey) => void
}) {
  return (
    <label className="field">
      <span>Parameter</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as SensorKey)}
      >
        {sensors.map((sensor) => (
          <option key={sensor.key} value={sensor.key}>
            {sensor.name}
          </option>
        ))}
      </select>
    </label>
  )
}
