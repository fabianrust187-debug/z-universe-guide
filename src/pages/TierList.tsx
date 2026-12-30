import { Link } from 'react-router-dom'
import { fighters, fighterSlug, SOURCE_TIER, type Tier } from '../data/game'
import FighterArt from '../components/FighterArt'
const order: Tier[] = ['SSS','SS','S','A','B','C']
export default function TierList() {
  return (<section><h1>Tier List – Best Characters</h1>
    <p className="muted">Community tier list, based on {SOURCE_TIER}. Rankings reflect each character’s performance and impact in their best environment, per the source. This is a community assessment, not official data – and we rank for long-term meta, roles and synergies, not momentary power. Entries with an editorial note include hands-on impressions from our own account (74+ hours played) and are labelled as such.</p>
    <p><strong>Updated Dec 30, 2026 — v3.4: Kefla added as fighter No. 57 (SS)</strong></p>
    <div className="card"><h2>Why we changed it</h2><p>We listened to the feedback from our Discord post: Super Saiyan Blue Vegito in A and Toppo in SS did not reflect how these fighters actually feel in game. So in this v2 we moved Vegito up to S – his UTR base stats and Potential upside are too high for A, even though his kit is swingy – and Toppo down to S, because his damage and overall impact sit below the SS core despite Revive, True Damage and Collapse. Super Saiyan Blue Goku stays in S, now at the top of the tier as the best Sub-DPS. Update (Dec 26, 2026): following feedback from the official Discord server team, we moved Vegito up once more – from S to SSS. They rate UTR Vegito as the game's best damage dealer, and with his full kit now documented (a 600% Ultimate that scales with his Potential types) we agree. This list is player-made, not official – feedback and tier discussions are very welcome.</p></div>
    <p>🏆 Looking for full teams instead of single rankings? See the <Link to="/meta-team">Endgame Team Builds on the Meta Team page</Link>.</p>
    {order.map(t => <div className={`tier-band tb-${t}`} key={t}><h2 className="tier-band-head"><span className={`tier t${t}`}>{t}</span></h2><div className="grid tier-grid">{fighters.filter(f=>f.tier===t).map(f => <div className="card fighter-card compact" key={f.name}><FighterArt fighter={f} /><h3><Link to={`/characters/${fighterSlug(f.name)}`}>{f.name}</Link></h3><p>{f.element} · {f.role}</p><p className="muted">{f.focus}</p>{f.note && <p className="note">📝 {f.note}</p>}</div>)}</div></div>)}
  </section>)
}
