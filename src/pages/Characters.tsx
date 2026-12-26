import { Link } from 'react-router-dom'
import { fighters, fighterSlug } from '../data/game'
import FighterArt from '../components/FighterArt'
export default function Characters() {
  return (<section><h1>Characters – Full Roster</h1>
    <p className="muted">{fighters.length} fighters listed with the tier, element and role given by the tier-list source (Gamegoin, Dec 2026). Tap a fighter for details and role-based teammate picks. Detailed skill numbers are <strong>to be verified</strong> in game before we publish them – we do not invent stats.</p>
    <div className="grid">{fighters.map(f => <div className="card fighter-card" key={f.name}><FighterArt fighter={f} /><span className={`tier t${f.tier}`}>{f.tier}</span><h3><Link to={`/characters/${fighterSlug(f.name)}`}>{f.name}</Link></h3><p>{f.element} · {f.role}</p><p className="muted">{f.focus}</p>{f.note && <p className="note">📝 {f.note}</p>}<p><Link to={`/characters/${fighterSlug(f.name)}`}>Details & teammates →</Link></p></div>)}</div>
  </section>)
}
