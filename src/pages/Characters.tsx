import { useState } from 'react'
import { Link } from 'react-router-dom'
import { fighters, fighterSlug } from '../data/game'
import FighterArt from '../components/FighterArt'
export default function Characters() {
  const [query,setQuery] = useState('')
  const [tier,setTier] = useState('')
  const results = fighters.filter(f=>(!tier || tier===f.tier) &&
    [f.name,f.role,f.element].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return (<section><h1>Characters – Full Roster</h1>
    <p className="muted">{fighters.length} fighters listed with the tier, element and role given by the tier-list source (Gamegoin, Dec 2026). Tap a fighter for details and role-based teammate picks. Detailed skill numbers are <strong>to be verified</strong> in game before we publish them – we do not invent stats.</p>
    <p>⭐ Looking for the rarest heroes in the game? The <Link to="/utr-heroes">UTR Heroes skill overview</Link> collects everything known so far about Broly, Vados and Champa and Super Saiyan Blue Vegito – including the Weakness question from Discord.</p>
    <div className="filters">
      <input type="search" aria-label="Search fighters" placeholder="Name, role or element" value={query} onChange={e=>setQuery(e.target.value)}/>
      <select aria-label="Tier" value={tier} onChange={e=>setTier(e.target.value)}>
        <option value="">All tiers</option>
        {Array.from(new Set(fighters.map(f=>f.tier))).map(t=><option key={t}>{t}</option>)}
      </select>
      <span role="status">{results.length} fighters</span>
      <button onClick={()=>{setQuery(''); setTier('')}}>Reset</button>
    </div>
    <div className="grid">{results.map(f => <div className="card" key={f.name}><FighterArt fighter={f} /><span className={`tier t${f.tier}`}>{f.tier}</span><h3><Link to={`/characters/${fighterSlug(f.name)}`}>{f.name}</Link></h3><p>{f.element} · {f.role}</p><p className="muted">{f.focus}</p>{f.note && <p className="note">📝 {f.note}</p>}<p><Link to={`/characters/${fighterSlug(f.name)}`}>Details & teammates →</Link></p></div>)}</div>
  </section>)
}

