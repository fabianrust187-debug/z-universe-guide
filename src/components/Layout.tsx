import { Link, NavLink, Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { fightersBySlug } from '../data/game'

const titles: Record<string, string> = {
  '/': 'Z Universe Guide – Tier List, Codes & Characters for Z Universe: Energy Burst',
  '/tier-list': 'Tier List – Z Universe: Energy Burst | Z Universe Guide',
  '/codes': 'Redeem Codes (Dec 2026) – Z Universe: Energy Burst | Z Universe Guide',
  '/characters': 'Characters & Roster – Z Universe: Energy Burst | Z Universe Guide',
  '/meta-team': 'Meta Team – Best Team from the Editor’s Roster | Z Universe Guide',
  '/guides/links': 'Link Partners Guide – Best Links for Every UTR | Z Universe Guide',
  '/guides/beginner': 'Beginner & Reroll Guide – Z Universe: Energy Burst | Z Universe Guide',
  '/about': 'About & Disclaimer | Z Universe Guide',
}
export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (pathname.startsWith('/characters/')) {
      const f = fightersBySlug.get(pathname.split('/')[2])
      document.title = f ? `${f.name} – Tier ${f.tier} Character Guide | Z Universe Guide` : titles['/characters']
    } else {
      document.title = titles[pathname] ?? titles['/']
    }
  }, [pathname])
  return (
    <div className="app">
      <header className="nav">
        <Link to="/" className="logo"><span className="dball" aria-hidden="true">★</span>Z Universe <span>Guide</span></Link>
        <nav>
          <NavLink to="/tier-list">Tier List</NavLink>
          <NavLink to="/codes">Codes</NavLink>
          <NavLink to="/characters">Characters</NavLink>
          <NavLink to="/meta-team">Meta Team</NavLink>
          <NavLink to="/guides/beginner">Beginner Guide</NavLink>
          <NavLink to="/guides/links">Link Guide</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer>
        <p><strong>Z Universe Guide</strong> is an unofficial fan site. Not affiliated with Kauai Rooster Games, Bandai Namco or Toei Animation. Dragon Ball and all character names are trademarks of their respective owners.</p>
        <p>Found this guide helpful? <a href="https://ko-fi.com/vegetarox" target="_blank" rel="noreferrer">Support us on Ko-fi ☕</a></p>
        <p className="muted">Tier data: community assessment based on public sources (see each page). Last updated: Dec 23, 2026.</p>
      </footer>
    </div>
  )
}
