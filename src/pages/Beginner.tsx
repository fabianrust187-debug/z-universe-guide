import { Link } from 'react-router-dom'
export default function Beginner() {
  return (<section><h1>Beginner & Reroll Guide</h1>
    <p className="muted">v1 framework – mechanics below are limited to what public sources document. Anything not yet verified in game is marked as such.</p>
    <h2>1. Redeem every code first</h2><p>Free Radar summons, Diamonds and Zeni from the <Link to="/codes">current codes</Link> are the fastest early boost – redeem them before you spend anything.</p>
    <h2>2. Think in roles, not just rarity</h2><p>The game uses rarities up to SSR+ and UR, but a balanced team matters more: a Warrior/DPS core, a Support for healing and buffs (e.g. Tournament of Power No. 17, Whis or Kami Piccolo per the <Link to="/tier-list">tier list</Link>), and control/debuffs. Build for long-term meta and synergies, not a single high number.</p>
    <h2>3. Reroll targets (community view)</h2><p>Based on the source tier list, Broly (SSS) and the SS group – Golden Frieza, Super Saiyan Caulifla, Vegito, Tournament of Power No. 17 – are the strongest documented starting targets. Treat this as a community assessment, to be verified against your own pulls.</p>
    <h2>4. Practical note from our account</h2><p>Hands-on impression (74+ hours): Caulifla performs as strongly as her ranking suggests; Goku Black (Rose), despite an SS ranking in the source list, felt weaker in real fights. Prioritise what proves itself in your team.</p>
  </section>)
}
