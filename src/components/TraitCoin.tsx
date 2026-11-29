import { traits } from '../data/profile'

type Props = {
  faces: readonly [number, number] // trait index on the front and back face
  flips?: number // half-turns so far; even shows the front, odd the back
  small?: boolean // icon-only medallion
}

// Decorative coin showing traits on both faces. Same metal and flip CSS as the hero coin (index.css),
// but not clickable: the parent decides when it turns. Hidden from screen readers; headings name the traits.
export default function TraitCoin({ faces, flips = 0, small = false }: Props) {
  return (
    <span aria-hidden className={small ? 'trait-coin trait-coin-small' : 'trait-coin'}>
      <span className="coin-inner" style={{ transform: `rotateY(${flips * 180}deg)` }}>
        {faces.map((index, side) => {
          const { label, Icon } = traits[index]
          return (
            <span key={side} className={side ? 'coin-face coin-back' : 'coin-face'}>
              <Icon className="coin-icon" strokeWidth={1.5} />
              <span className="coin-label">{label}</span>
            </span>
          )
        })}
      </span>
    </span>
  )
}
