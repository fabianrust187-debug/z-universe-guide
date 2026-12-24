import { Link } from 'react-router-dom'
import { fighters, fighterSlug } from '../data/game'
import FighterArt from '../components/FighterArt'

const byName = new Map(fighters.map(f => [f.name, f]))

const heroes: { name: string; emoji: string; tagline: string; skills: { label: string; text: string }[] }[] = [
  {
    name: 'Broly',
    emoji: '💥',
    tagline: 'The UTR berserker at the very top of the current tier list.',
    skills: [
      { label: 'Ultimate', text: 'Firing it costs Broly 30% of his own HP – in return his ATK goes up and the enemy is hit with Seal.' },
      { label: 'Angry Rampage (passive)', text: 'Once his HP drops below 30%, he enters Rampage for 45 seconds: Haste and Block Rate rise, he becomes immune to knock-up, and even his basic attack changes form.' },
      { label: 'Ultimate Saiyan (passive)', text: 'His basic attacks are guaranteed to apply one of three debuffs – Collapse, Seal or Vulnerable.' },
      { label: 'Death immunity', text: 'When Broly would fall, he refuses to die for up to 8 seconds.' },
    ],
  },
  {
    name: 'Vados and Champa',
    emoji: '✨',
    tagline: 'The UTR support duo.',
    skills: [
      { label: 'Healing', text: 'Their healing output sits slightly above Tournament of Power No. 17’s – but unlike him, they bring no Damage Reduction buff for the team.' },
      { label: 'Debuff removal', text: 'They can dispel up to 3 debuffs, clearing nasty effects off your team.' },
      { label: 'Basic attack', text: 'Every basic attack is guaranteed to land one random debuff on the enemy: Grievous Wound, Silence or Laceration.' },
    ],
  },
  {
    name: 'Super Saiyan Blue Vegito',
    emoji: '🔵',
    tagline: 'The first UTR hero in the game.',
    skills: [
      { label: 'Potential (core mechanic)', text: 'Potential randomly grants Vegito different buffs – no two fights with him play out exactly the same.' },
      { label: 'Big Potential outcomes', text: 'Among the possible results are an AoE Intimidation that can silence the Ultimates of 5 enemies, or a shield that protects the whole team.' },
      { label: 'Stacking Potential', text: 'Holding 4 Potential at once grants him a damage buff.' },
      { label: 'Stats over scaling', text: 'His skill scaling is low, but his UTR base stats are very high – that combination is why he currently sits in tier S (community-adjusted).' },
    ],
  },
]

export default function UtrHeroes() {
  return (<section>
    <h1>UTR Heroes – Skill Overview</h1>
    <p className="muted">UTR Heroes – Skill Overview. Newer servers don’t show UTR skill details in-game yet — here is what is known so far, summarized from community sources (Gamegoin, accessed Dec 2026). Full in-game skill texts are still being collected.</p>

    {heroes.map(h => {
      const f = byName.get(h.name)!
      return (<div key={h.name}>
        <h2>{h.emoji} {f.name}</h2>
        <div className="card">
          <FighterArt fighter={f} large />
          <span className={`tier t${f.tier}`}>{f.tier}</span>
          <h3><Link to={`/characters/${fighterSlug(f.name)}`}>{f.name}</Link></h3>
          <p>{f.element} · {f.role}</p>
          <p><strong>{h.tagline}</strong></p>
          <p className="muted">{f.focus}</p>
          {f.note && <p className="note">📝 {f.note}</p>}
          <h4>Skill overview</h4>
          <ul>
            {h.skills.map(s => <li key={s.label}><strong>{s.label}:</strong> {s.text}</li>)}
          </ul>
        </div>
      </div>)
    })}

    <h2>❓ Your questions from Discord</h2>
    <div className="card">
      <h3>Is there a UTR hero with Weakness or Determined?</h3>
      <p>Based on everything documented so far: no UTR hero applies Weakness. Weakness currently comes from Goku Black (guaranteed), Toppo (basic attacks can apply it) and Android 13 (Weakness stacks reduce enemy Haste and healing). ‘Determined’ is not documented in any source yet — if you have a screenshot of that debuff, send it over and we will add it.</p>
    </div>
    <div className="card">
      <h3>Where can I read all UTR skill descriptions?</h3>
      <p>Right here — this page collects them. It will be completed as full in-game texts become available on newer servers.</p>
    </div>
    <p className="muted">Looking for a specific fighter instead? The full roster with tiers, elements and roles is on the <Link to="/characters">characters page</Link>, and the rankings are on the <Link to="/tier-list">tier list</Link>.</p>
  </section>)
}
