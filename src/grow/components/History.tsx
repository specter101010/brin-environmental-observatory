import { useMemo, useState } from 'react'
import { Download, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  archive,
  FIRST_DAY,
  LAST_DAY,
  sensors,
  type SensorKey,
} from '../data/mock'
import Section from './Section'
import ParameterPicker from './ParameterPicker'
import TimeChart from './TimeChart'

const PAGE_SIZE = 8
const columns = ['ts', ...sensors.map((sensor) => sensor.key)] as const
export default function History() {
  const [from, setFrom] = useState('2026-03-28')
  const [to, setTo] = useState(LAST_DAY)
  const [key, setKey] = useState<SensorKey>('rain')
  const [page, setPage] = useState(0)
  const valid = from && to && from <= to
  const records = useMemo(
    () =>
      valid
        ? archive.filter(
            (row) => row.ts.slice(0, 10) >= from && row.ts.slice(0, 10) <= to,
          )
        : [],
    [from, to, valid],
  )
  const recent = useMemo(() => records.slice().reverse(), [records])
  const pages = Math.ceil(records.length / PAGE_SIZE)
  const sensor = sensors.find((item) => item.key === key)!
  function exportCsv() {
    const csv = [
      columns.join(','),
      ...records.map((row) => columns.map((column) => row[column]).join(',')),
    ].join('\r\n')
    const url = URL.createObjectURL(
      new Blob([csv], { type: 'text/csv;charset=utf-8' }),
    )
    const link = document.createElement('a')
    link.href = url
    link.download = 'grow-readings-' + from + '_' + to + '.csv'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return (
    <Section
      id="history"
      label="OBSERVATION ARCHIVE"
      title="Historical readings"
      description="Explore the observation archive from September 10, 2025 to March 29, 2026."
    >
      <article className="panel chart-panel">
        <div className="filters">
          <label className="field">
            <span>From</span>
            <input
              type="date"
              lang="en"
              min={FIRST_DAY}
              max={LAST_DAY}
              value={from}
              onChange={(e) => {
                setFrom(e.target.value)
                setPage(0)
              }}
            />
          </label>
          <label className="field">
            <span>To</span>
            <input
              type="date"
              lang="en"
              min={FIRST_DAY}
              max={LAST_DAY}
              value={to}
              onChange={(e) => {
                setTo(e.target.value)
                setPage(0)
              }}
            />
          </label>
          <ParameterPicker value={key} onChange={setKey} />
          <button
            className="button export"
            onClick={exportCsv}
            disabled={!records.length}
          >
            <Download size={16} /> Export CSV
          </button>
        </div>
        {records.length > 0 ? (
          <>
            <TimeChart
              key={key}
              points={records.map((r) => ({
                label: r.ts.slice(5, 10) + ' ' + r.ts.slice(11, 16),
                observed: r[key],
              }))}
              name={sensor.name}
              unit={sensor.unit}
              color={sensor.color}
            />
            <div className="data-table">
              <table>
                <caption>Station readings · {sensor.name}</caption>
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">Time (WIB)</th>
                    <th scope="col">
                      {sensor.name} ({sensor.unit})
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recent
                    .slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
                    .map((row) => (
                      <tr key={row.ts}>
                        <td>{row.ts.slice(0, 10)}</td>
                        <td>{row.ts.slice(11, 16)}</td>
                        <td>{row[key].toFixed(sensor.digits)}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            <div className="pagination">
              <span>
                {page * PAGE_SIZE + 1}–
                {Math.min((page + 1) * PAGE_SIZE, records.length)} of{' '}
                {records.length.toLocaleString('en-US')} readings
              </span>
              <div>
                <button
                  className="icon-button"
                  aria-label="Previous readings"
                  disabled={!page}
                  onClick={() => setPage(page - 1)}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  className="icon-button"
                  aria-label="Next readings"
                  disabled={page + 1 >= pages}
                  onClick={() => setPage(page + 1)}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="empty" role="status">
            {valid
              ? 'No readings in this range. Try selecting a wider range.'
              : 'Choose both dates and set the end date on or after the start date.'}
          </div>
        )}
      </article>
    </Section>
  )
}
