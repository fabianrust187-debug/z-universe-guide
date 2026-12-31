import { Link } from 'react-router-dom'
import { fighters, fighterSlug, SOURCE_TIER, type Tier } from '../data/game'
import FighterArt from '../components/FighterArt'
const order: Tier[] = ['SSS','SS','S','A','B','C']
export default function TierList() {
  return (<section><h1>Tier List – Best Characters</h1>
    <p className="muted">Community tier list, based on {SOURCE_TIER}. Rankings reflect each character’s performance and impact in their best environment, per the source. This is a community assessment, not official data – and we rank for long-term meta, roles and synergies, not momentary power. Entries with an editorial note include hands-on impressions from our own account (74+ hours played) and are labelled as such.</p>
    <p><strong>Updated Dec 30, 2026 — v3.4: Kefla added as fighter No. 57 (SS)</strong></p>
    <p>🏆 Looking for full teams instead of single rankings? See the <Link to="/meta-team">Endgame Team Builds on the Meta Team page</Link>.</p>
    {order.map(t => <div className={`tier-band tb-${t}`} key={t}><h2 className="tier-band-head"><span className={`tier t${t}`}>{t}</span></h2><div className="grid tier-grid">{fighters.filter(f=>f.tier===t).map(f => <div className="card fighter-card compact" key={f.name}><FighterArt fighter={f} /><h3><Link to={`/characters/${fighterSlug(f.name)}`}>{f.name}</Link></h3><p>{f.element} · {f.role}</p><p className="muted">{f.focus}</p>{f.note && <p className="note">📝 {f.note}</p>}</div>)}</div></div>)}
  </section>)
}
