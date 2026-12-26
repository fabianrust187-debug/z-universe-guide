import { Link, NavLink, Outlet } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { fightersBySlug } from '../data/game'

const titles: Record<string, string> = {
  '/': 'Z Universe Guide – Tier List, Codes & Characters for Z Universe: Energy Burst',
  '/tier-list': 'Tier List – Z Universe: Energy Burst | Z Universe Guide',
  '/codes': 'Redeem Codes (Dec 2026) – Z Universe: Energy Burst | Z Universe Guide',
  '/characters': 'Characters & Roster – Z Universe: Energy Burst | Z Universe Guide',
  '/meta-team': 'Meta Team – Best Team from the Editor’s Roster | Z Universe Guide',
  '/utr-heroes': 'UTR Heroes – Skill Overview | Z Universe Guide',
  '/guides/beginner': 'Beginner & Reroll Guide – Z Universe: Energy Burst | Z Universe Guide',
  '/about': 'About & Disclaimer | Z Universe Guide',
}
export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
    if (pathname.startsWith('/characters/')) {
      const f = fightersBySlug.get(pathname.split('/')[2])
      document.title = f ? `${f.name} – Tier ${f.tier} Character Guide | Z Universe Guide` : titles['/characters']
    } else {
      document.title = titles[pathname] ?? titles['/']
    }
  }, [pathname])
  return (
    <div className="app">
      <header className="nav" onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
        <div className="wrap">
          <button className="menu" aria-label="Menu" aria-expanded={open} aria-controls="links" onClick={()=>setOpen(!open)}>{open ? '×' : '☰'}</button>
          <Link to="/" className="logo" onClick={()=>setOpen(false)}><img width="37" height="37" src="/favicon.svg" alt="" />Z Universe <span>Guide</span></Link>
          <nav id="links" className={open ? 'open' : ''} onClick={()=>setOpen(false)}>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/tier-list">Tier List</NavLink>
            <NavLink to="/characters">Characters</NavLink>
            <NavLink to="/meta-team">Meta Team</NavLink>
            <NavLink to="/utr-heroes">UTR Heroes</NavLink>
            <NavLink to="/guides/beginner">Beginner Guide</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
          <NavLink className="gift" to="/codes"><Gift /> Codes</NavLink>
        </div>
      </header>
      <main className={pathname === '/' ? 'home' : 'wrap'}><Outlet /></main>
      <footer>
        <p><strong>Z Universe Guide</strong> is an unofficial fan site. Not affiliated with Kauai Rooster Games, Bandai Namco or Toei Animation. Dragon Ball and all character names are trademarks of their respective owners.</p>
        <p>Found this guide helpful? <a href="https://ko-fi.com/vegetarox" target="_blank" rel="noreferrer">Support us on Ko-fi ☕</a></p>
        <p className="muted">Tier data: community assessment based on public sources (see each page). Last updated: Dec 23, 2026.</p>
      </footer>
    </div>
  )
}


export function Gift() {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round"><path d="M2 8h20v5H2zM4 13v8h16v-8M12 8v13M12 8C1 8 6 -4 12 8C18 -4 23 8 12 8Z"/></svg>
}
