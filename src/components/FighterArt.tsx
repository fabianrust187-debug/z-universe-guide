import { useState } from 'react'
import type { Fighter } from '../data/game'

// Local copies of the artwork already referenced in game.ts (credits on About).
const localArt: Record<string,string> = {
  Broly: '/featured/00.webp', Jiren: '/featured/09.webp',
  'Golden Frieza': '/featured/02.webp', 'Super Saiyan 4 Vegeta': '/featured/04.webp',
  'Kami Piccolo': '/featured/06.webp', Vegito: '/featured/07.webp',
  'Super Saiyan Blue Goku': '/goku.webp', 'Super Saiyan Blue Vegeta': '/vegeta.webp',
}

/** Character artwork with a designed fallback: the wrapper always shows a
 *  gradient in the fighter's element colour with the tier letter behind the
 *  image. If the image is missing or fails to load, the <img> is hidden and
 *  the styled surface remains – never a broken-image icon. */
export default function FighterArt({ fighter, large = false }: { fighter: Fighter; large?: boolean }) {
  const [failed, setFailed] = useState<string>()
  const show = !!fighter.image && failed !== fighter.name
  return (
    <div className={`art el-${fighter.element.toLowerCase()}${large ? ' art-lg' : ''}`}>
      <span className="art-letter">{fighter.tier}</span>
      {show && (
        <img
          src={localArt[fighter.name] ?? fighter.image}
          alt={`${fighter.name} artwork`}
          loading="lazy"
          onError={() => setFailed(fighter.name)}
        />
      )}
    </div>
  )
}

