import { lazy, Suspense } from 'react'
import { useQuery } from '@tanstack/react-query'
import { growAsset } from './assets'
import Header from './components/Header'
import Hero from './components/Hero'
import Monitoring from './components/Monitoring'
import Section from './components/Section'
import Validation from './components/Validation'
import Model from './components/Model'
import Gallery from './components/Gallery'
import { getStation } from './data/mock'

const Forecast = lazy(() => import('./components/Forecast'))
const History = lazy(() => import('./components/History'))
export default function App() {
  const { data, status, refetch } = useQuery({
    queryKey: ['demo-station'],
    queryFn: getStation,
    refetchInterval: 5000,
    refetchIntervalInBackground: true,
  })
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main" className="container main">
        <Hero
          rain={data?.forecast.values.reduce((sum, n) => sum + n, 0) ?? 0}
        />
        {status === 'error' && (
          <div className="empty" role="alert">
            The station feed failed to load.{' '}
            <button className="button export" onClick={() => void refetch()}>
              Try again
            </button>
          </div>
        )}
        {data && (
          <>
            <Monitoring data={data} />
            <Suspense
              fallback={<p role="status">Loading the forecast chart…</p>}
            >
              <Forecast data={data} />
            </Suspense>
          </>
        )}
        <Suspense fallback={<p role="status">Loading historical readings…</p>}>
          <History />
        </Suspense>
        <Section
          id="research"
          label="RESEARCH NOTES"
          title="How GROW was evaluated"
          description="Field sensor validation and the rainfall model behind the observatory."
        >
          <div className="research-grid">
            <Validation />
            <Model />
          </div>
        </Section>
        <Gallery />
      </main>
      <footer className="grow-footer">
  <div className="container grow-footer-inner">
    <div className="grow-footer-brand">
      <a href="#top" aria-label="GROW home">
        <img
          src={growAsset('logo.png')}
          alt="GROW"
          className="grow-footer-logo"
        />
      </a>
      <p>Peatland Weather Observatory</p>
    </div>

    <div className="grow-footer-actions">
      <nav aria-label="Footer navigation" className="grow-footer-links">
        <a href="#monitoring">Monitoring</a>
        <a href="#forecast">Forecast</a>
        <a href="#team">Team</a>
      </nav>

      <a className="grow-footer-top" href="#top">
        Back to top <span aria-hidden="true">↑</span>
      </a>
    </div>
  </div>
</footer>
    </div>
  )
}
