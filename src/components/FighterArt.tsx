import { useState } from 'react'
import type { Fighter } from '../data/game'

/** Character artwork with a designed fallback: the wrapper always shows a
 *  gradient in the fighter's element colour with the tier letter behind the
 *  image. If the image is missing or fails to load, the <img> is hidden and
 *  the styled surface remains – never a broken-image icon. */
export default function FighterArt({ fighter, large = false }: { fighter: Fighter; large?: boolean }) {
  const [failed, setFailed] = useState(false)
  const show = !!fighter.image && !failed
  return (
    <div className={`art el-${fighter.element.toLowerCase()}${large ? ' art-lg' : ''}`}>
      <span className="art-letter">{fighter.tier}</span>
      {show && (
        <img
          src={fighter.image}
          alt={`${fighter.name} artwork`}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
