import {
  Radio,
  Server,
  Database,
  BrainCircuit,
  LayoutDashboard,
} from 'lucide-react'
import { RMSE } from '../data/mock'

const stages = [
  { name: 'Sensors', detail: 'Capture eight field measurements', icon: Radio },
  { name: 'Server', detail: 'Receives station readings', icon: Server },
  {
    name: 'Database',
    detail: 'Stores timestamped observations',
    icon: Database,
  },
  {
    name: 'LSTM',
    detail: 'Uses 24 h to forecast the next 6 h',
    icon: BrainCircuit,
  },
  {
    name: 'Dashboard',
    detail: 'Displays observations and forecasts',
    icon: LayoutDashboard,
  },
]
export default function Model() {
  return (
    <article className="panel research-panel">
      <div className="panel-head">
        <div>
          <span className="eyebrow">MODEL PIPELINE</span>
          <h3>From field to forecast</h3>
        </div>
      </div>
      <ol className="pipeline">
        {stages.map(({ name, detail, icon: Icon }) => (
          <li key={name}>
            <span className="sensor-icon">
              <Icon size={17} />
            </span>
            <div>
              <strong>{name}</strong>
              <small>{detail}</small>
            </div>
          </li>
        ))}
      </ol>
      <p className="fineprint">
        The study used 4,041 observations from September 10, 2025 to March 29,
        2026.
      </p>
      <div className="model-metric">
        <span>
          Best LSTM run
          <br />
          <small>24 h input · 6 h output</small>
        </span>
        <strong>
          {RMSE.toFixed(4)} <small>mm RMSE</small>
        </strong>
      </div>
    </article>
  )
}
