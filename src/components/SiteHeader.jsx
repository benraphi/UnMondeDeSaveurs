import { useState } from 'react'
import { NavLink } from 'react-router'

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
  { label: 'Photos', to: '/photosvente' },
  { label: 'Contact', to: '/contact' }
]

export default function SiteHeader () {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(null)

  const closeAll = () => {
    setOpen(false)
    setExpanded(null)
  }

  const link = ({ label, to }) => (
    <NavLink to={to} end onClick={closeAll}>{label}</NavLink>
  )

  return (
    <header className="site-header">
      <button
        className="menu-toggle"
        type="button"
        aria-controls="site-nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span aria-hidden="true">{open ? '✕' : '☰'}</span> Menu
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
