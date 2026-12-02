import { RotateCw } from 'lucide-react'
import { useState } from 'react'
import { profile, traits } from '../data/profile'

export default function Coin() {
  // Each click adds one half-turn. Even steps face front (portrait), odd steps face back (a trait).
  const [step, setStep] = useState(0)
  const onPortrait = step % 2 === 0
  // Which trait the back face holds:
  //   step:       0  1  2  3  4  5  6  7 ...
  //   showing:    P  T0 P  T1 P  T2 P  T0 ...   (P = portrait, T = trait)
  //   traitIndex: 0  0  0  1  1  2  2  0 ...
  // It changes only on clicks that flip TO the back (while the back still faces away),
  // never on the flip back to the portrait, otherwise the next trait would flash mid-flip.
  const flipsToBack = Math.ceil(step / 2) // how many times the coin has landed on its back
  const traitIndex = Math.max(0, flipsToBack - 1) % traits.length
  const trait = traits[traitIndex]

  return (
    <div className="flex flex-col items-center gap-5">
      <button
        type="button"
        onClick={() => setStep((s) => s + 1)}
        aria-label="Flip coin"
        className="coin rounded-full outline-offset-8"
      >
        {/* Rotation keeps growing so the coin always spins the same way. */}
        <span className="coin-inner" style={{ transform: `rotateY(${step * 180}deg)` }}>
          <span className="coin-face" aria-hidden={!onPortrait}>
            <img src={profile.portrait} alt="" className="coin-portrait portrait-crop" />
          </span>
          <span className="coin-face coin-back" aria-hidden={onPortrait}>
            <trait.Icon className="coin-icon" strokeWidth={1.5} aria-hidden />
            <span className="coin-label">{trait.label}</span>
          </span>
        </span>
      </button>
      <p className="coin-caption inline-flex items-center gap-1.5" aria-hidden>
        <RotateCw className="size-4" /> Flip the coin
      </p>
      <p className="sr-only" aria-live="polite">
        Showing: {onPortrait ? `portrait of ${profile.name}` : trait.label}
      </p>
    </div>
  )
}
