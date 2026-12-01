import { useEffect, useState } from 'react'
import { Moon, Sun, Monitor, Menu, X } from 'lucide-react'
import { growAsset } from '../assets'

const links = [
  ['Monitoring', 'monitoring'],
  ['Forecast', 'forecast'],
  ['History', 'history'],
  ['Research', 'research'],
  ['Showcase', 'gallery'],
  ['Team', 'team'],
]
const themes = ['system', 'light', 'dark'] as const
type Theme = (typeof themes)[number]

export default function Header() {
  const [menu, setMenu] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('grow-theme')
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  })
  useEffect(() => {
    document.querySelector('.grow-app')?.setAttribute('data-theme', theme)
  }, [theme])
  const next = themes[(themes.indexOf(theme) + 1) % themes.length]
  const ThemeIcon =
    theme === 'system' ? Monitor : theme === 'light' ? Sun : Moon
  return (
    <header className="header">
      <div className="container header-inner">
        <a className="brand" href="#top">
        <img
          src={growAsset('logo.png')}
          alt="GROW"
          className="grow-footer-logo"
        />
        </a>
        <nav aria-label="Main navigation" className={menu ? 'nav open' : 'nav'}>
          {links.map(([label, id]) => (
            <a href={'#' + id} key={id} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button"
            aria-label={'Switch to ' + next + ' theme'}
            title={'Theme: ' + theme}
            onClick={() => {
              setTheme(next)
              localStorage.setItem('grow-theme', next)
            }}
          >
            <ThemeIcon size={18} />
          </button>
          <button
            className="icon-button menu-button"
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}
