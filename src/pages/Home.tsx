import { Link } from 'react-router-dom'
import { codes, fighters, fighterSlug } from '../data/game'
import FighterArt from '../components/FighterArt'
import { Gift } from '../components/Layout'
import { CopyCode } from './Codes'

const featured = ['Broly','Jiren','Golden Frieza','Super Saiyan 4 Vegeta','Kami Piccolo','Vegito']

function Poster() {
  return <div className="poster" aria-hidden="true">
    <div className="sun"/>
    <svg viewBox="0 0 1000 500" preserveAspectRatio="none">
      {Array.from({ length: 130 }, (_, i) =>
        <path key={i} transform={`rotate(${i * 137.5} 510 290)`}
          d={`M${630 + i * 57 % 360} 290 L1250 ${282+i%9} V293 Z`}
          fill={i%3 ? '#ffecd0' : '#ff820b'} opacity={.1 + (i%6)*.075}/>)}
    </svg>
    <img className="vegeta" src="/vegeta.webp" alt=""/>
    <img className="goku" src="/goku.webp" alt=""/>
  </div>
}

export default function Home() {
  return (<>
    <section className="hero">
      <div className="wrap">
        <Poster />
        <div className="intro">
          <div className="label">Unofficial fan guide</div>
          <h1>Z Universe<span>Energy Burst</span></h1>
          <p>Find your strongest fighters, build a team and claim rewards in Z Universe: Energy Burst.</p>
          <div className="actions">
            <Link className="btn" to="/tier-list">View tier list <span>→</span></Link>
            <Link className="btn ghost" to="/codes"><Gift/> Redeem codes</Link>
          </div>
        </div>
      </div>
    </section>
    <div className="wrap">
      <section>
        <div className="heading"><h2>Top fighters</h2><Link to="/characters">All {fighters.length} fighters →</Link></div>
        <div className="lineup">{featured.map(name=>{
          const f = fighters.find(entry=>entry.name===name)
          if(!f) return null
          return <Link key={name} className="portrait" to={`/characters/${fighterSlug(name)}`}>
            <FighterArt fighter={f}/>
            <span className={`tier t${f.tier}`}>{f.tier}</span>
            <div className="caption"><strong>{name.replace('Super Saiyan 4','SSJ4')}</strong><small>{f.role.split(' /')[0]}</small></div>
          </Link>
        })}</div>
      </section>
      <section>
        <div className="heading"><h2>Latest codes</h2><Link to="/codes">All {codes.length} codes →</Link></div>
        <div className="rewards">{codes.slice(0,3).map(c=><div className="card" key={c.code}>
          <CopyCode code={c.code}/><p>{c.reward}</p><small>{c.added}</small>
        </div>)}</div>
      </section>
    <section><h2>Meta Team</h2><div className="card"><h3>The editor’s roster, ranked for the long-term meta</h3><p>Nine fighters from a real 74-hour account, grouped into Core, Strong and Bench – with the team-building logic behind the ranking: Rage battery, team buffs, main DPS, sustain. Including an honest editorial downgrade where practice disagrees with the paper tier.</p><p><Link to="/meta-team">See the Meta Team →</Link></p></div></section>
    <section><h2>Updates</h2><div className="card"><h3>Dec 23, 2026 – v2: Meta Team & character pages</h3><p>New: the <Link to="/meta-team">Meta Team</Link> page and a detail page for every one of the {fighters.length} fighters – with role-based teammate picks and prev/next browsing. Skill numbers stay “to be verified” until checked in game.</p></div><div className="card"><h3>Dec 18, 2026 – New code DISCORD1218</h3><p>The newest weekly Discord code adds 5 Super Radar, 50k Zeni and 50k Hero EXP. Full list on the <Link to="/codes">codes page</Link>.</p></div><div className="card"><h3>Site launch – v1</h3><p>Tier list, codes, character roster and beginner guide are live in v1. Ratings marked “to be verified” will be confirmed in game first.</p></div></section>
      <details className="card"><summary>Game information</summary>
        <p>Z Universe: Energy Burst by Kauai Rooster Games · Android · Released October 2026</p>
        <p className="muted">Google Play at launch of the guide · 100,000+ downloads · 4.8 stars</p>
      </details>
    </div>
  </>)
}

