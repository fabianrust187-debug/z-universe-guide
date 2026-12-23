import { Link } from 'react-router-dom'
import { fighters, metaRoster, fighterSlug, SOURCE_TIER, type MetaGroup } from '../data/game'
import FighterArt from '../components/FighterArt'

const byName = new Map(fighters.map(f => [f.name, f]))
const groups: { id: MetaGroup; title: string; blurb: string }[] = [
  { id: 'Core', title: '⭐ Core – build around these', blurb: 'The four pillars of the roster: damage, Rage, buffs and sustain. If resources are limited, invest here first.' },
  { id: 'Strong', title: '💪 Strong – first picks after the core', blurb: 'High-value fighters that complete the team picture: a second buffer, a sub-DPS and a second sustain layer.' },
  { id: 'Bench', title: '🪑 Bench – situational', blurb: 'Useful in the right mode or matchup, but not where long-term resources should go first.' },
]

export default function MetaTeam() {
  return (<section>
    <h1>Meta Team – The Editor’s Roster, Ranked</h1>
    <p className="muted">This page ranks <strong>the nine fighters on the editor’s own account</strong> by long-term meta value – roles and synergies over momentary power. Tier, element, role and focus for every fighter come from {SOURCE_TIER}. The ranking and the team-building logic below are <strong>editorial recommendations</strong>; where a verdict comes from hands-on play instead of the source, it is labelled as an editorial note.</p>
    <p className="note">📝 Based on the editor’s known roster (74h played); exact team size and formations vary by mode – recommendations are editorial, stats come from the cited tier-list source.</p>

    {groups.map(g => (
      <div key={g.id}>
        <h2>{g.title}</h2>
        <p className="muted">{g.blurb}</p>
        <div className="grid">
          {metaRoster.filter(p => p.group === g.id).map(p => {
            const f = byName.get(p.name)!
            return (<div className="card" key={p.name}>
              <FighterArt fighter={f} />
              <span className={`tier t${f.tier}`}>{f.tier}</span>
              <h3>#{metaRoster.indexOf(p) + 1} <Link to={`/characters/${fighterSlug(f.name)}`}>{f.name}</Link></h3>
              <p>{f.element} · {f.role}</p>
              <p className="muted">{f.focus}</p>
              <p>{p.reason}</p>
              {p.editorial && <p className="note">📝 {p.editorial}</p>}
            </div>)
          })}
        </div>
      </div>
    ))}

    <h2>🧩 Team-Building Logic – Which Roles a Strong Team Needs</h2>
    <p className="muted">Editorial recommendation, derived only from the focus texts of the fighters above. Fill these roles first; the exact slots depend on the mode you are playing.</p>
    <div className="grid">
      <div className="card"><h3>🔋 Rage Battery</h3><p><strong>Golden Frieza</strong> – steals enemy Rage and shares it with all allies. Faster Ultimates for the whole team is the single biggest synergy lever in this roster.</p></div>
      <div className="card"><h3>🎯 Main DPS</h3><p><strong>Super Saiyan Caulifla</strong> – best raw DPS in the source list, with the survivability to stay on the field. Everything else exists to make her hit more often and harder.</p></div>
      <div className="card"><h3>📣 Team Buffs</h3><p><strong>Kami Piccolo</strong> (ATK, Lifesteal, Haste) and <strong>Super Saiyan Blue Vegeta</strong> (ATK/Crit) multiply the whole team’s output instead of adding one more lone damage dealer.</p></div>
      <div className="card"><h3>⚔️ Sub-DPS / Debuff</h3><p><strong>Super Saiyan Blue Goku</strong> – burst combo damage plus DEF reduction on the enemy, the pairing the source list itself suggests next to Caulifla.</p></div>
      <div className="card"><h3>🛡️ Support & Healing</h3><p><strong>Whis</strong> (damage sharing, massive healing, shield, dispel) as the sustain core, with <strong>Android 17</strong> (defensive healing and shield) as the No. 17-style second shielding layer when a mode demands more durability.</p></div>
      <div className="card"><h3>🧱 Control & Durability (flex)</h3><p><strong>Majin Buu</strong> – AOE Imprison and survival tools for drawn-out fights. The flex slot: swap him in when control beats raw damage, not a default pick.</p></div>
    </div>
    <p className="muted">The honest exception: <strong>Goku Black (Rose)</strong> is SS tier in the source list, but sits on the bench here – in the editor’s own fights he felt noticeably weaker than that ranking suggests. We keep the source tier visible everywhere and mark the downgrade as what it is: an editorial verdict, to be verified in practice. Full rankings on the <Link to="/tier-list">tier list</Link>, all fighters on the <Link to="/characters">characters page</Link>.</p>
  </section>)
}
