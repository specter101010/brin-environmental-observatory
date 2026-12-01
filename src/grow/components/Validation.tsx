import { sensors, validation } from '../data/mock'

export default function Validation() {
  return (
    <article className="panel research-panel">
      <div className="panel-head">
        <div>
          <span className="eyebrow">FIELD COMPARISON</span>
          <h3>Sensor vs. NASA</h3>
        </div>
      </div>
      <div className="comparison-list">
        {Object.entries(validation).map(([key, { sensor, nasa }]) => {
          const meta = sensors.find((metric) => metric.key === key)!
          const relative = (Math.abs(sensor - nasa) / nasa) * 100
          const max = Math.max(sensor, nasa) * 1.15
          return (
            <div key={key} className="comparison">
              <div className="comparison-title">
                <strong>{meta.name}</strong>
                <span>{relative.toFixed(1)}% difference</span>
              </div>
              <div>
                <span>Sensor</span>
                <div className="track">
                  <i style={{ width: (sensor / max) * 100 + '%' }} />
                </div>
                <b>
                  {sensor.toFixed(1)} {meta.unit}
                </b>
              </div>
              <div>
                <span>NASA</span>
                <div className="track nasa">
                  <i style={{ width: (nasa / max) * 100 + '%' }} />
                </div>
                <b>
                  {nasa.toFixed(1)} {meta.unit}
                </b>
              </div>
            </div>
          )
        })}
      </div>
      <p className="fineprint">
        The study found smaller differences for air temperature and humidity.
        Rainfall and wind speed varied more because of local weather and
        conditions around the sensor.
      </p>
      <p className="fineprint">
        The bars illustrate the comparison. Relative difference uses the absolute
        gap divided by the NASA value.
      </p>
    </article>
  )
}
