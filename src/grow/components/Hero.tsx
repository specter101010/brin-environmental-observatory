import { ArrowDown, ArrowUpRight } from 'lucide-react'
import CountUp from './CountUp'
import Peatland from './Peatland'
import { RMSE } from '../data/mock'

export default function Hero({ rain }: { rain: number }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <div className="eyebrow hero-eyebrow">
          <i /> PEATLAND WEATHER OBSERVATORY
        </div>
        <h1 id="hero-title">
          Weather above.
          <br />
          <em>Water below.</em>
        </h1>
        <p>
          Monitor weather and hydrology in oil palm peatlands. Track eight field
          measurements and see rainfall six hours ahead with the GROW research
          prototype.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#monitoring">
            View monitoring <ArrowDown size={16} />
          </a>
          <a className="button secondary" href="#forecast">
            Explore forecast <ArrowUpRight size={16} />
          </a>
        </div>
        <dl className="metrics">
          <div>
            <dt>Observations</dt>
            <dd>
              <CountUp value={4041} />
            </dd>
          </div>
          <div>
            <dt>Sensor parameters</dt>
            <dd>
              <CountUp value={8} />
            </dd>
          </div>
          <div>
            <dt>Model RMSE</dt>
            <dd>
              <CountUp value={RMSE} digits={4} /> <small>mm</small>
            </dd>
          </div>
        </dl>
      </div>
      <Peatland rain={rain} />
    </section>
  )
}
