import { Link, useParams } from 'react-router-dom'
import { fighters, fightersBySlug, fighterSlug, bestTeammates, SOURCE_TIER } from '../data/game'
import FighterArt from '../components/FighterArt'

export default function CharacterDetail() {
  const { slug } = useParams()
  const fighter = slug ? fightersBySlug.get(slug) : undefined
  if (!fighter) {
    return (<section><h1>Fighter not found</h1>
      <p className="muted">This character is not in our roster yet. <Link to="/characters">Back to all characters →</Link></p>
    </section>)
  }
  const idx = fighters.indexOf(fighter)
  const prev = idx > 0 ? fighters[idx - 1] : undefined
  const next = idx < fighters.length - 1 ? fighters[idx + 1] : undefined
  const mates = bestTeammates(fighter)
  return (<section>
    <p><Link to="/characters">← All characters</Link></p>
    <div className="detail-head">
      <span className={`tier t${fighter.tier}`}>{fighter.tier}</span>
      <h1>{fighter.name}</h1>
      <p className="detail-meta">{fighter.element} · {fighter.role}</p>
    </div>
    <FighterArt fighter={fighter} large />
    <div className="card"><h3>Focus</h3><p>{fighter.focus}</p>
      {fighter.note && <p className="note">📝 {fighter.note}</p>}
    </div>
    {fighter.verdict && <div className="card verdict-card"><h3>⚖️ Is he good?</h3><p>{fighter.verdict}</p>
      <p className="muted">Editorial verdict of this guide, derived only from the tier, role and kit documented on this page – no invented numbers.</p>
    </div>}
    <h2>🤝 Best Teammates</h2>
    <p className="muted">Editorial synergy picks based on roles, derived from the roster data on this site: supports are paired with damage dealers and a tank, damage dealers with supports, and so on. These are general role-coverage recommendations – no specific in-game synergy effects are claimed or invented.</p>
    <div className="grid">{mates.map(m => <div className="card fighter-card" key={m.name}><FighterArt fighter={m} /><span className={`tier t${m.tier}`}>{m.tier}</span><h3><Link to={`/characters/${fighterSlug(m.name)}`}>{m.name}</Link></h3><p>{m.element} · {m.role}</p><p className="muted">{m.focus}</p></div>)}</div>
    <h2>📊 Skills</h2>
    {fighter.skills ? <>
      <p className="muted">Original in-game skill texts, transcribed from the in-game compendium preview (LV. 2000, Awakening 60). Recorded from the German game version on Dec 25, 2026 and translated to English. Parts that were cut off or unreadable in the recordings are marked as such – nothing is invented or filled in.</p>
      {fighter.skills.map(s => <div className="card skill-card" data-type={s.type} key={s.type + s.name}><h3>{s.name} <span className="muted">· {s.type}</span></h3><p style={{ whiteSpace: 'pre-line' }}>{s.text}</p></div>)}
      {fighter.skillsNote && <p className="note">📝 {fighter.skillsNote}</p>}
    </> : <div className="card"><p><strong>Skills & numbers: to be verified in game.</strong></p>
      <p className="muted">We publish exact skill values only after checking them in game ourselves – we do not invent stats. Tier, element, role and focus above come from {SOURCE_TIER}. See where {fighter.name} ranks on the <Link to="/tier-list">tier list</Link> or in the editor’s <Link to="/meta-team">meta team</Link>.</p>
    </div>}
    <p className="prevnext">
      <span>{prev && <Link to={`/characters/${fighterSlug(prev.name)}`}>← {prev.name}</Link>}</span>
      <span>{next && <Link to={`/characters/${fighterSlug(next.name)}`}>{next.name} →</Link>}</span>
    </p>
  </section>)
}
