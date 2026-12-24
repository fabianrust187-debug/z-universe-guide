import { Link } from 'react-router-dom'
import { fighters, metaRoster, fighterSlug, SOURCE_TIER, type MetaGroup } from '../data/game'
import FighterArt from '../components/FighterArt'

const byName = new Map(fighters.map(f => [f.name, f]))
const groups: { id: MetaGroup; title: string; blurb: string }[] = [
  { id: 'Core', title: '⭐ Core – build around these', blurb: 'The four pillars of the roster: damage, Rage, buffs and sustain. If resources are limited, invest here first.' },
  { id: 'Strong', title: '💪 Strong – first picks after the core', blurb: 'High-value fighters that complete the team picture: a second buffer, a sub-DPS and a second sustain layer.' },
  { id: 'Bench', title: '🪑 Bench – situational', blurb: 'Useful in the right mode or matchup, but not where long-term resources should go first.' },
]

const endgameBuilds: { name: string; members: { name: string; slot: string }[]; why: string; who: string; note?: string }[] = [
  {
    name: '🌋 Caulifla Burst Core',
    members: [
      { name: 'Super Saiyan Caulifla', slot: 'Main DPS' },
      { name: 'Super Saiyan Blue Goku', slot: 'Sub-DPS' },
      { name: 'Kami Piccolo', slot: 'Team Buffs' },
      { name: 'Golden Frieza', slot: 'Rage Battery' },
      { name: 'Tournament of Power No. 17', slot: 'Defensive Support' },
    ],
    why: 'Caulifla is the damage core – the source list credits her with the best raw DPS numbers and strong survivability. Blue Goku’s Destruction debuff cuts enemy DEF by 20%, so her AOE burst hits even harder, and the source list itself pairs him with her. Kami Piccolo multiplies the whole team with ATK, Lifesteal and Haste buffs, Golden Frieza steals enemy Rage and shares it with all allies for faster Ultimates, and No. 17 keeps everyone standing with high healing and team Ultimate DMG Taken Reduction.',
    who: 'Endgame players who have Caulifla built and want the highest burst ceiling.',
    note: 'Swap option: Whis (damage sharing, massive healing, shield, dispel) or Vados and Champa (healing plus debuff removal) can take the support slot.',
  },
  {
    name: '🔵 Blue Vegeta Carry (no Caulifla needed)',
    members: [
      { name: 'Super Saiyan Blue Vegeta', slot: 'Carry' },
      { name: 'Super Saiyan Blue Vegito', slot: 'UTR Anchor / Burst Control' },
      { name: 'Kami Piccolo', slot: 'Offensive Buffs' },
      { name: 'Golden Frieza', slot: 'Rage Battery' },
      { name: 'Tournament of Power No. 17', slot: 'Defensive Support' },
    ],
    why: 'Vegeta carries while buffing the whole team (teamwide ATK/Crit) and healing himself, so he does not need a support slot of his own. Kami Piccolo stacks more offensive buffs (ATK, Lifesteal, Haste) on top, Golden Frieza keeps the team’s Ultimates cycling as its Rage battery, No. 17 covers the defensive side with healing and Ultimate DMG Taken Reduction, and Vegito adds UTR base stats with Potential upside.',
    who: 'Players without Caulifla dupes – or anyone who already invested into Blue Vegeta.',
    note: 'Community-tested: SSB Vegeta outperforms SSB Goku when you don\'t have Caulifla dupes — Goku only pulls ahead with Caulifla as main DPS. Built for players who already invested into Blue Vegeta — that investment is NOT wasted.',
  },
  {
    name: '💀 Broly Destruction Sustain',
    members: [
      { name: 'Broly', slot: 'Main DPS / Berserker' },
      { name: 'Toppo', slot: 'Warrior – Revive & True Damage' },
      { name: 'Goku Black (Rose)', slot: 'Control-DPS' },
      { name: 'Vados and Champa', slot: 'Healing & Dispel' },
      { name: 'Tournament of Power No. 17', slot: 'Damage Reduction / Healing' },
    ],
    why: 'Built to outlast long fights: Broly’s Angry Rampage self-buff kicks in below 30% HP and he brings death immunity, Toppo revives once per battle and adds True Damage and Collapse, and Goku Black (Rose) controls the enemy with DOT, Silence, Stun and Execute. Behind them, Vados and Champa heal and remove up to 3 debuffs while No. 17 stacks healing and team Ultimate DMG Taken Reduction.',
    who: 'Long fights where sustain and control beat raw burst.',
    note: 'Swap option: Whis is the purely defensive alternative for the support slot (damage sharing, massive healing and shield). Honest note on Rosé: his kit has a high ceiling on paper, but in the editor’s own fights he felt inconsistent in practice – the same editorial verdict as on the tier list.',
  },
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

    <h2>🏆 Endgame Team Builds</h2>
    <p className="muted">Endgame Team Builds — built from kit synergies and community feedback, updated Dec 24, 2026. Every fighter fact below comes from {SOURCE_TIER}; the compositions themselves are editorial recommendations.</p>
    {endgameBuilds.map(b => (
      <div key={b.name}>
        <h3>{b.name}</h3>
        <div className="grid">
          {b.members.map(m => {
            const f = byName.get(m.name)!
            return (<div className="card" key={m.name}>
              <FighterArt fighter={f} />
              <span className={`tier t${f.tier}`}>{f.tier}</span>
              <h3><Link to={`/characters/${fighterSlug(f.name)}`}>{f.name}</Link></h3>
              <p><strong>{m.slot}</strong></p>
              <p>{f.element} · {f.role}</p>
              <p className="muted">{f.focus}</p>
            </div>)
          })}
        </div>
        <p><strong>Why it works:</strong> {b.why}</p>
        <p className="muted"><strong>Who it’s for:</strong> {b.who}</p>
        {b.note && <p className="note">📝 {b.note}</p>}
      </div>
    ))}
  </section>)
}
