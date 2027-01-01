import { Link } from 'react-router-dom'
import { fighters, fighterSlug } from '../data/game'
import FighterArt from '../components/FighterArt'

const byName = (n: string) => fighters.find(f => f.name === n)!

const PAIRINGS: { receiver: string; partner: string; passive: string; why: string }[] = [
  { receiver: 'Broly', partner: 'Super Saiyan 4 Goku', passive: 'Dragon Fist', why: 'Front-row Block +12% and HP +15% keep the berserker alive where he fights – and rage-reduction immunity protects his ramp.' },
  { receiver: 'Super Saiyan Blue Vegito', partner: 'Goku Black (Rose)', passive: 'Moment of Resurrection', why: 'A flat ATK +15%, and every team Ultimate feeds him Primal Force stacks for even more Ultimate damage.' },
  { receiver: 'Jiren', partner: 'Super Saiyan Blue Goku', passive: 'Super Blue Full Power', why: 'Damage bonus +8% and +20% Ultimate damage against targets below 20% HP – tailor-made for Jiren\u2019s 960% finisher Ultimate.' },
  { receiver: 'Kefla', partner: 'Goku Black (Rose)', passive: 'Moment of Resurrection', why: 'ATK +15% scales everything Kefla does: her 400% Heavy Ki Spheres and her shield of 300% of ATK. (Crit alternative: Super Saiyan 4 Vegeta.)' },
  { receiver: 'Vados and Champa', partner: 'Whis', passive: 'Gourmet', why: 'HP +10%, and after every Special Technique the linked hero heals the lowest ally for 20% of ATK per second – a second healer hiding in the link slot.' },
]

const PASSIVES: { partner: string; passive: string; effect: string }[] = [
  { partner: 'Goku Black (Rose)', passive: 'Moment of Resurrection', effect: 'ATK +15%. Team Ultimates grant Primal Force stacks \u2192 more Ultimate damage.' },
  { partner: 'Zamasu', passive: 'Unceasing\u2026 (name cut off in game)', effect: 'ATK +15%. Every attack restores HP equal to 5% of ATK; Special damage +10%; lowers the healing of targets hit.' },
  { partner: 'Super Saiyan 4 Goku', passive: 'Dragon Fist', effect: 'HP +15%; front row: Block +12%. ATK +12% for 5 sec. after a Special; rage-reduction immunity for the strongest ally.' },
  { partner: 'Super Saiyan 4 Vegeta', passive: 'Title shown in Chinese in game (\u201CMonkey God\u201D)', effect: 'ATK +8%, Crit Rate +4%. Crit Damage +7% for 5 sec. after a Special; the Ultimate applies Vulnerability.' },
  { partner: 'Super Saiyan Blue Goku', passive: 'Super Blue Full Power', effect: 'Damage bonus +8%. Ultimate deals +20% damage to targets below 20% HP; ATK/Crit boosts after the Ultimate.' },
  { partner: 'Super Saiyan Blue Vegeta', passive: 'Proud Prince', effect: 'ATK & HP +8%. A shield of 200% of ATK after the Ultimate, which bursts for damage when it fades.' },
  { partner: 'Tournament of Power No. 17', passive: 'Infinite Energy', effect: 'HP +15%. Energy marks when allies take Ultimate damage (each +0.5% ATK); heals the lowest ally per mark; Psychic Shield for everyone after his Ultimate.' },
  { partner: 'Tournament of Power No. 18', passive: 'Valkyrie', effect: 'Damage reduction +8% (+8% more while a shield is active). A shield of 20% of max HP after the Ultimate; the Ultimate can Stun.' },
  { partner: 'Mystic Gohan', passive: 'Nobis Power', effect: 'ATK +8%, damage reduction +3%. The Ultimate can apply Weakened; the Special applies Collapse.' },
  { partner: 'Golden Frieza', passive: 'Imperial\u2026 (name cut off in game)', effect: 'HP +10%. Ultimates drain up to 200 Rage from an enemy; 5% lifesteal on damage dealt.' },
  { partner: 'Whis', passive: 'Gourmet', effect: 'HP +10%. After a Special Technique, heals the lowest ally for 20% of ATK per second for 5 sec.' },
]

export default function LinkGuide() {
  return (<section>
    <h1>Link Partners Guide</h1>
    <p className="muted">Who should carry whom? The best link partner for every UTR hero – theorycrafted with everyone maxed, so only the link passive decides. Plus every link passive in the game, documented from the in-game text.</p>

    <h2>How linking works</h2>
    <div className="grid">
      <div className="card"><h3><span className="step-num">1</span> Only UTR heroes take a link</h3><p>No other rarity has a link slot. If a hero is not UTR, he can never receive a partner – that is the first thing to check.</p></div>
      <div className="card"><h3><span className="step-num">2</span> The partner stays on the bench</h3><p>You attach a hero from your box who does not fight himself. The fighter receives bonus stats based on the partner's level and stars – a UR partner transfers the full stars, an SSR+ partner does not.</p></div>
      <div className="card"><h3><span className="step-num">3</span> Read the partner's Link skill</h3><p>Some heroes carry a real link passive that only affects the linked hero – that passive is the big difference. No Link skill means stats only. Open the hero, tap the Link skill, and read exactly what your fighter would get.</p></div>
    </div>

    <p className="note">🔗 <strong>The four rules:</strong> Only <strong>UTR</strong> heroes can receive a link. The partner should be <strong>UR</strong> – only UR partners transfer the full stars. Only <strong>11 UR heroes</strong> have a link passive at all (full list below). SSR+ partners give fewer stars and never a passive.</p>

    <h2>Best partner for every UTR</h2>
    <div className="link-grid">
      {PAIRINGS.map(p => { const r = byName(p.receiver), g = byName(p.partner); return (
        <div className="card link-pair" key={p.receiver}>
          <div className="link-arts"><FighterArt fighter={r} /><span className="link-arrow" aria-hidden="true">→</span><FighterArt fighter={g} /></div>
          <h3><Link to={`/characters/${fighterSlug(r.name)}`}>{r.name}</Link></h3>
          <p className="link-with">with <Link to={`/characters/${fighterSlug(g.name)}`}>{g.name}</Link></p>
          <p><span className="passive-chip">{p.passive}</span></p>
          <p className="muted">{p.why}</p>
        </div>) })}
    </div>

    <h2>Every link passive in the game</h2>
    <p className="muted">Only these 11 heroes have one. Everyone else – including every SSR+ – gives bonus stats and nothing more.</p>
    <div className="card table-card"><table><thead><tr><th>Partner (UR)</th><th>Link passive</th><th>What the linked hero gets</th></tr></thead><tbody>
      {PASSIVES.map(p => <tr key={p.partner}><td><Link to={`/characters/${fighterSlug(p.partner)}`}>{p.partner}</Link></td><td>{p.passive}</td><td>{p.effect}</td></tr>)}
    </tbody></table></div>

    <p className="note">📝 <strong>Theory list:</strong> everyone maxed, stars and levels equal – in a real account, a higher-starred partner can beat the "perfect" passive, which is why the editor's own links on the <Link to="/meta-team">Meta Team page</Link> follow his actual roster. Passive texts documented from the in-game popups (Dec 2026); two passive names are cut off in the game itself and marked as such.</p>
  </section>)
}
