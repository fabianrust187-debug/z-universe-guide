import { Link } from 'react-router-dom'
import { codes, fighters } from '../data/game'
export default function Home() {
  const top = fighters.filter(f => f.tier === 'SSS' || f.tier === 'SS').slice(0, 6)
  return (<>
    <section className="hero">
      <h1>Z Universe: Energy Burst <span>Fan Guide</span></h1>
      <p>The community hub for the unofficial Dragon Ball gacha by <strong>Kauai Rooster Games</strong> – tier list, working codes, the full roster and practical guides. Built on long-term meta, roles and synergies, not just momentary power.</p>
      <div className="cta"><Link className="btn" to="/tier-list">View Tier List</Link><Link className="btn ghost" to="/codes">Get Free Codes</Link></div>
      <div className="stats">
        <div><strong>Oct 2026</strong><span>Release</span></div>
        <div><strong>100,000+</strong><span>Downloads</span></div>
        <div><strong>4.8 ★</strong><span>Google Play rating</span></div>
        <div><strong>Android</strong><span>Platform</span></div>
      </div>
    </section>
    <section><h2>🎁 Latest Codes</h2><div className="grid">{codes.slice(0,3).map(c => <div className="card" key={c.code}><code>{c.code}</code><p>{c.reward}</p></div>)}</div><p><Link to="/codes">All {codes.length} codes →</Link></p></section>
    <section><h2>🏆 Top Tier Right Now</h2><div className="grid">{top.map(f => <div className="card" key={f.name}><span className={`tier t${f.tier}`}>{f.tier}</span><h3>{f.name}</h3><p>{f.role}</p><p className="muted">{f.focus}</p></div>)}</div><p><Link to="/tier-list">Full tier list →</Link></p></section>
    <section><h2>📰 Updates</h2><div className="card"><h3>Dec 18, 2026 – New code DISCORD1218</h3><p>The newest weekly Discord code adds 5 Super Radar, 50k Zeni and 50k Hero EXP. Full list on the <Link to="/codes">codes page</Link>.</p></div><div className="card"><h3>Site launch – v1</h3><p>Tier list, codes, character roster and beginner guide are live in v1. Character detail pages, team builds and a team builder are planned next – ratings marked “to be verified” will be confirmed in game first.</p></div></section>
  </>)
}
