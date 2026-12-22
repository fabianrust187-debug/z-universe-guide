import { fighters, SOURCE_TIER, type Tier } from '../data/game'
const order: Tier[] = ['SSS','SS','S','A','B','C']
export default function TierList() {
  return (<section><h1>Tier List – Best Characters</h1>
    <p className="muted">Community tier list, based on {SOURCE_TIER}. Rankings reflect each character’s performance and impact in their best environment, per the source. This is a community assessment, not official data – and we rank for long-term meta, roles and synergies, not momentary power. Entries with an editorial note include hands-on impressions from our own account (74+ hours played) and are labelled as such.</p>
    {order.map(t => <div key={t}><h2><span className={`tier t${t}`}>{t}</span></h2><div className="grid">{fighters.filter(f=>f.tier===t).map(f => <div className="card" key={f.name}><h3>{f.name}</h3><p>{f.element} · {f.role}</p><p className="muted">{f.focus}</p>{f.note && <p className="note">📝 {f.note}</p>}</div>)}</div></div>)}
  </section>)
}
