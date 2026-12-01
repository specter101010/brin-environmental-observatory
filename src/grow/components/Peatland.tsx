import type { CSSProperties } from 'react'
import { CloudRain } from 'lucide-react'

const palms = [
  [55, 194, 0.67],
  [132, 177, 1],
  [236, 184, 0.85],
  [342, 166, 1.2],
  [447, 188, 0.8],
  [512, 178, 0.99],
]
export default function Peatland({ rain }: { rain: number }) {
  return (
    <div
      className="peatland"
      style={
        {
          '--water-travel': -Math.min(20, rain * 1.1) + 'px',
          '--rain-speed': Math.max(0.55, 1.7 - rain * 0.055) + 's',
        } as CSSProperties
      }
    >
      <div className="illustration-caption">
        <span>PEATLAND CROSS-SECTION</span>
        <span>
          <i /> GROW-01
        </span>
      </div>
      <svg
        viewBox="0 0 560 335"
        role="img"
        aria-label="Oil palms rooted in peat above an animated water table influenced by the rainfall forecast"
      >
        <defs>
          <linearGradient id="peat" x2="0" y2="1">
            <stop stopColor="#253a31" />
            <stop offset="1" stopColor="#182b28" />
          </linearGradient>
          <linearGradient id="water" x2="0" y2="1">
            <stop stopColor="#4298a0" stopOpacity=".49" />
            <stop offset="1" stopColor="#37646f" stopOpacity=".12" />
          </linearGradient>
          <pattern
            id="grid"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 28V0H28"
              stroke="#b9ddd2"
              strokeOpacity=".09"
              fill="none"
            />
          </pattern>
          <pattern
            id="sediment"
            width="24"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="m3 5 5 -1m7 8 4 1"
              stroke="#91a18a"
              strokeOpacity=".24"
              strokeWidth="1.4"
            />
          </pattern>
          <symbol id="palm" viewBox="-41 -75 82 100" overflow="visible">
            <path
              d="M0 5Q-2-28 5-57"
              stroke="#a5a789"
              strokeWidth="6"
              fill="none"
            />
            <path
              d="M5-57Q-16-72-36-49Q-18-58 5-57Q21-74 39-54Q19-60 5-57Q-18-57-22-35Q-12-50 5-57Q24-55 31-38Q17-47 5-57Q6-74 25-73Q14-65 5-57Q-6-75-18-72Q-8-66 5-57Z"
              fill="#8dbc80"
            />
            <path
              d="M0 5l-12 9m12-9 9 19m-9-19 16 6M0 5l-3 17"
              fill="none"
              stroke="#a5a789"
              opacity=".55"
            />
          </symbol>
        </defs>
        <rect width="560" height="335" fill="url(#grid)" />
        <path
          d="M0 185Q56 175 111 181T226 180T340 173T462 182T560 174V335H0Z"
          fill="url(#peat)"
        />
        <path
          d="M0 185Q56 175 111 181T226 180T340 173T462 182T560 174V335H0Z"
          fill="url(#sediment)"
        />
        <path
          d="M0 185Q56 175 111 181T226 180T340 173T462 182T560 174"
          stroke="#84ae73"
          strokeWidth="3"
          fill="none"
        />
        {palms.map(([x, y, s]) => (
          <use
            key={x}
            href="#palm"
            x={-41}
            y={-75}
            width="82"
            height="100"
            transform={'translate(' + x + ' ' + (y - 9) + ') scale(' + s + ')'}
          />
        ))}
        <g className="water-level">
          <path
            d="M0 247q44 6 94 0t94 0t94 0t94 0t94 0t94 0v125H0Z"
            fill="url(#water)"
            stroke="#6fc9dd"
            strokeWidth="1.5"
          />
          <path
            d="M335 236h90l12-11h84"
            stroke="#95d5df"
            strokeDasharray="4 4"
            fill="none"
          />
          <text x="518" y="218" textAnchor="end" fill="#bce8ed" fontSize="13">
            Water table
          </text>
        </g>
        <path
          d="M286 181v-55m-16 0h32m-12-9h8v9m-18 5-11 10h15z"
          stroke="#d8dfba"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="286" cy="122" r="3" fill="#e8bf77" />
        {Array.from({ length: 25 }, (_, i) => (
          <line
            key={i}
            className="rain-drop"
            x1={12 + i * 23}
            x2={8 + i * 23}
            y1={27 + ((i * 17) % 104)}
            y2={41 + ((i * 17) % 104)}
            style={{ animationDelay: -(i % 11) * 0.13 + 's' }}
            stroke="#8acde7"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        ))}
        <text x="23" y="222" fill="#abc4a9" fontSize="13">
          Peat layer
        </text>
      </svg>
      <div className="illustration-footer">
        <span>
          <CloudRain size={16} /> Modeled rainfall
        </span>
        <strong>
          {rain.toFixed(1)} mm <small>/ next 6 h</small>
        </strong>
      </div>
    </div>
  )
}
