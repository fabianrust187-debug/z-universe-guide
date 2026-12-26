import { codes, SOURCE_CODES } from '../data/game'
export default function CodesPage() {
  return (<section><h1>Redeem Codes – December 2026</h1>
    <p className="muted">Source: {SOURCE_CODES}. Codes can expire without notice – if one fails, it has most likely expired.</p>
    <div className="card table-card"><table><thead><tr><th>Code</th><th>Rewards</th><th>Added</th></tr></thead><tbody>{codes.map(c => <tr key={c.code}><td><code>{c.code}</code></td><td>{c.reward}</td><td>{c.added ?? '–'}</td></tr>)}</tbody></table></div>
    <h2>How to redeem</h2><ol><li>From the main lobby, tap <strong>Profile</strong> in the top-right corner.</li><li>Tap <strong>Redeem Code</strong>.</li><li>Enter the code and press <strong>Confirm</strong>. Repeat for each code.</li></ol>
    <p className="muted">Tip from the source: copy &amp; paste codes instead of typing them – letter/number mixes are easy to mistype. New codes are usually shared via the game’s official Facebook/Discord channels.</p>
  </section>)
}
