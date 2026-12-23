'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const entries = [
  { label: 'Accueil', to: '/' },
  {
    label: 'Cocktails',
    children: [
      { label: 'Cocktail dinatoire', to: '/cocktails/cocktailsdinatoires' },
      { label: 'Mises en bouche', to: '/cocktails/misesenbouche' },
      { label: 'Cocktails chauds/froids/sucrés', to: '/cocktails/cocktailschaudsfroidssucres' }
    ]
  },
  {
    label: 'Réceptions',
    children: [
      { label: 'Buffet froid', to: '/receptions/buffetfroid' },
      { label: 'Soirées à thème', to: '/receptions/soireeatheme' }
    ]
  },
  { label: 'Plats en livraison', to: '/servicetraiteur' },
  { label: 'Vente à emporter', to: '/venteaemporter' },
  { label: 'Photos', to: '/photosvente' }
]

export default function SiteHeader () {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(null)

  const closeAll = () => {
    setOpen(false)
    setExpanded(null)
  }

  const link = ({ label, to }) => {
    const active = pathname === to
    return (
      <Link
        href={to}
        className={active ? 'active' : undefined}
        aria-current={active ? 'page' : undefined}
        onClick={closeAll}
      >
        {label}
      </Link>
    )
  }

  return (
    <header className="site-header">
      <button
        className="menu-toggle"
        type="button"
        aria-label="Menu"
        aria-controls="site-nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 7h18M3 12h18M3 17h18'} />
        </svg>
      </button>
      <nav id="site-nav" className={open ? 'open' : ''} aria-label="Navigation principale">
        <ul className="nav-list">
          {entries.map(entry => entry.children
            ? (
              <li key={entry.label} className="has-children">
                <button
                  type="button"
                  aria-expanded={expanded === entry.label}
                  onClick={() => setExpanded(expanded === entry.label ? null : entry.label)}
                >
                  {entry.label} <span aria-hidden="true">▾</span>
                </button>
                <ul className={expanded === entry.label ? 'submenu open' : 'submenu'}>
                  {entry.children.map(child => <li key={child.to}>{link(child)}</li>)}
                </ul>
              </li>
              )
            : <li key={entry.label}>{link(entry)}</li>
          )}
        </ul>
      </nav>
    </header>
  )
}
