import { useState } from 'react'
import { codes, SOURCE_CODES } from '../data/game'
export default function CodesPage() {
  return (<section><h1>Redeem Codes – December 2026</h1>
    <p className="muted">Source: {SOURCE_CODES}. Codes can expire without notice – if one fails, it has most likely expired.</p>
    <table><thead><tr><th>Code</th><th>Rewards</th><th>Added</th></tr></thead><tbody>{codes.map(c => <tr key={c.code}><td><CopyCode code={c.code} /></td><td>{c.reward}</td><td>{c.added ?? '–'}</td></tr>)}</tbody></table>
    <h2>How to redeem</h2><ol><li>From the main lobby, tap <strong>Profile</strong> in the top-right corner.</li><li>Tap <strong>Redeem Code</strong>.</li><li>Enter the code and press <strong>Confirm</strong>. Repeat for each code.</li></ol>
    <p className="muted">Tip from the source: copy &amp; paste codes instead of typing them – letter/number mixes are easy to mistype. New codes are usually shared via the game’s official Facebook/Discord channels.</p>
  </section>)
}


export function CopyCode({code}: {code:string}) {
  const [status,setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setStatus('Copied!')
    } catch {
      setStatus('Select code to copy')
    }
  }
  return <div className="copy"><code>{code}</code>
    <button aria-label={'Copy '+code} onClick={copy} onBlur={()=>setStatus('')}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/></svg>
    </button><small role="status">{status}</small>
  </div>
}
