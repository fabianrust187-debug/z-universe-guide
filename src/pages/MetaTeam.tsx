import { Link } from 'react-router-dom'
import { fighters, fighterSlug, SOURCE_TIER } from '../data/game'
import FighterArt from '../components/FighterArt'

const byName = new Map(fighters.map(f => [f.name, f]))
const currentTeam: { heading: string; members: { name: string; meta: string; text: string }[] }[] = [
  {
    heading: '🛡️ Front Row',
    members: [
      { name: 'Broly', meta: 'UTR · Lv. 800 · 2★ · Linked', text: 'Main tank & damage, Rampage carry.' },
      { name: 'Jiren', meta: 'UTR · Lv. 850', text: 'Limited UTR – new core member (since Dec 25).' },
    ],
  },
  {
    heading: '🎯 Back Row',
    members: [
      { name: 'Super Saiyan Blue Vegito', meta: 'UTR · Lv. 900 · 3★ · Linked', text: 'Control & damage, ~2.02M power, my strongest single hero.' },
      { name: 'Super Saiyan Caulifla', meta: 'SSR+ · Lv. 900 · 2★', text: 'AoE damage core.' },
      { name: 'Vados and Champa', meta: 'UTR · Lv. 850 · 3★ · Linked to Kami Piccolo', text: 'Healing & debuff cleanse; the link gives them Piccolo\u2019s level and stars.' },
    ],
  },
  {
    heading: '🆘 Assist',
    members: [
      { name: 'Super Saiyan 4 Vegeta', meta: 'UR · Lv. 800 · 5★', text: 'Assist slot.' },
    ],
  },
]
const bench: { name: string; meta: string; text: string }[] = [
  { name: 'Kami Piccolo', meta: 'UR · Lv. 850 · 3★', text: 'now my link partner for Vados; still my first swap-in when I need his ATK/Lifesteal/Haste buffs.' },
  { name: 'Super Saiyan Blue Goku', meta: 'UR · Lv. 800 · 5★', text: 'Caulifla\u2019s partner (Destruction DEF debuff), second-team carry.' },
  { name: 'Tournament of Power No. 17', meta: 'UR · Lv. 800 · 3★', text: 'defensive support option.' },
  { name: 'Majin Buu', meta: 'SSR+ · Lv. 800 · 4★', text: 'bench tank/support.' },
  { name: 'Golden Frieza', meta: 'UR · Lv. 850', text: 'Rage battery option – rotated out for Jiren.' },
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
    <h1>⭐ Vegetarox's Current Team — Server S138 (updated Dec 25, 2026)</h1>
    <p className="muted">My real in-game formation right now: all four UTR heroes, ~10.3M team power.</p>
    <p className="note">📝 Tier, element, role and focus for every fighter come from {SOURCE_TIER}. Levels, stars and links are from my own account (Dec 25, 2026); exact team size and formations vary by mode.</p>

    {currentTeam.map(row => (
      <div key={row.heading}>
        <h2>{row.heading}</h2>
        <div className="grid">
          {row.members.map(m => {
            const f = byName.get(m.name)!
            return (<div className="card fighter-card" key={m.name}>
              <FighterArt fighter={f} />
              <span className={`tier t${f.tier}`}>{f.tier}</span>
              <h3><Link to={`/characters/${fighterSlug(f.name)}`}>{f.name}</Link></h3>
              <p><strong>{m.meta}</strong></p>
              <p>{f.element} · {f.role}</p>
              <p className="muted">{f.focus}</p>
              <p>{m.text}</p>
            </div>)
          })}
        </div>
      </div>
    ))}

    <h2>🪑 Bench / Second Team</h2>
    <ul className="bench-list">
      {bench.map(b => (
        <li key={b.name}><strong>{b.name}</strong> ({b.meta}) — {b.text}</li>
      ))}
    </ul>
    <p className="muted">Full rankings on the <Link to="/tier-list">tier list</Link>, all fighters on the <Link to="/characters">characters page</Link>, and the three UTR heroes in detail on the <Link to="/utr-heroes">UTR Heroes page</Link>.</p>

    <h2>🏆 Endgame Team Builds</h2>
    <p className="muted">Endgame Team Builds — built from kit synergies and community feedback, updated Dec 24, 2026. Every fighter fact below comes from {SOURCE_TIER}; the compositions themselves are editorial recommendations.</p>
    {endgameBuilds.map(b => (
      <div key={b.name}>
        <h3>{b.name}</h3>
        <div className="grid">
          {b.members.map(m => {
            const f = byName.get(m.name)!
            return (<div className="card fighter-card" key={m.name}>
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
