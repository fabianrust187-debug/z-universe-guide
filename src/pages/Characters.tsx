import { fighters } from '../data/game'
export default function Characters() {
  return (<section><h1>Characters – Full Roster</h1>
    <p className="muted">{fighters.length} fighters listed with the tier, element and role given by the tier-list source (Gamegoin, Dec 2026). Detailed skill numbers are <strong>to be verified</strong> in game before we publish them – we do not invent stats.</p>
    <div className="grid">{fighters.map(f => <div className="card" key={f.name}><span className={`tier t${f.tier}`}>{f.tier}</span><h3>{f.name}</h3><p>{f.element} · {f.role}</p><p className="muted">{f.focus}</p>{f.note && <p className="note">📝 {f.note}</p>}</div>)}</div>
  </section>)
}
