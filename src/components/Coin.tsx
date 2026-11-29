import { useState } from 'react'
import { profile, traits } from '../data/profile'

export default function Coin() {
  // Each click adds one half-turn. Even steps face front (portrait), odd steps face back (a trait).
  const [step, setStep] = useState(0)
  const onPortrait = step % 2 === 0
  // Steps 1–2 → trait 0, 3–4 → trait 1, ... The back only changes on the click that flips TO it (while it still
  // faces away), never on the flip back to the portrait — otherwise the next trait flashes mid-flip.
  const trait = traits[Math.max(0, Math.floor((step - 1) / 2)) % traits.length]

  return (
    <div className="flex flex-col items-center gap-5">
      <button
        type="button"
        onClick={() => setStep((s) => s + 1)}
        aria-label="Flip coin"
        className="coin rounded-full outline-offset-8 focus-visible:outline-2 focus-visible:outline-accent"
      >
        {/* Rotation keeps growing so the coin always spins the same way. */}
        <span className="coin-inner" style={{ transform: `rotateY(${step * 180}deg)` }}>
          <span className="coin-face" aria-hidden={!onPortrait}>
            <img src={profile.portrait} alt="" className="coin-portrait" />
          </span>
          <span className="coin-face coin-back" aria-hidden={onPortrait}>
            <trait.Icon className="coin-icon" strokeWidth={1.5} aria-hidden />
            <span className="coin-label">{trait.label}</span>
          </span>
        </span>
      </button>
      <p className="text-sm text-neutral-500 dark:text-neutral-400" aria-hidden>
        Flip the coin
      </p>
      <p className="sr-only" aria-live="polite">
        Showing: {onPortrait ? `portrait of ${profile.name}` : trait.label}
      </p>
    </div>
  )
}
