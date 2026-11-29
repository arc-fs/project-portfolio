import { useState } from 'react'
import { profile, traits } from '../data/profile'
import { caglo as p } from '../data/projects'

const label = 'text-sm font-medium'

// CagLo modal content: the portrait coin under a spotlight, flipping to a trait like the hero coin.
// Its state is local and resets on every open (this mounts when the modal opens).
export default function CagLoDetails({ titleId }: { titleId: string }) {
  const [flipped, setFlipped] = useState(false)
  const trait = traits.find((t) => t.label === 'Continuous Learner') ?? traits[0]
  const showing = flipped ? trait.label : `portrait of ${profile.name}`

  return (
    <div>
      <div className="project-stage -mx-6 -mt-16 flex flex-col items-center gap-5 px-6 pt-16 pb-10 sm:-mx-10 sm:-mt-12 sm:pt-12">
        {/* Not .coin, so none of the hero coin's rules (floor shadow, wordmark size, tilt) apply. */}
        <button
          type="button"
          aria-label="Flip the CagLo coin"
          aria-describedby="caglo-coin-face"
          onClick={() => setFlipped((f) => !f)}
          className="trait-coin project-coin"
        >
          <span className="coin-inner" style={{ transform: `rotateY(${flipped ? 180 : 0}deg)` }}>
            <span className="coin-face" aria-hidden>
              <img src={profile.portrait} alt="" className="coin-portrait portrait-crop" />
            </span>
            <span className="coin-face coin-back" aria-hidden>
              <trait.Icon className="coin-icon" strokeWidth={1.5} />
              <span className="coin-label">{trait.label}</span>
            </span>
          </span>
        </button>
        {/* Same pattern as the hero coin: says which face is up, read on focus and after each flip. */}
        <p id="caglo-coin-face" className="sr-only" aria-live="polite">
          Showing: {showing}
        </p>
        <p className="coin-caption" aria-hidden>
          Flip the coin
        </p>
      </div>

      <h2
        id={titleId}
        className="font-serif text-[clamp(2.5rem,5vw,3.75rem)] leading-none font-light tracking-[-0.02em]"
      >
        {p.name}
      </h2>
      <p className="mt-3 font-serif text-xl text-muted italic">{p.kind}</p>
      <p className="mt-6 text-lg leading-[1.7]">{p.summary}</p>
      <dl className="mt-8 grid gap-5 leading-[1.7] sm:grid-cols-2">
        <div>
          <dt className={label}>My part</dt>
          <dd className="mt-1 text-muted">{p.role}</dd>
        </div>
        <div>
          <dt className={label}>Built with</dt>
          <dd className="mt-1 text-muted">{p.stack.join(', ')}</dd>
        </div>
      </dl>
      <a
        href={p.link.href}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-block rounded text-accent underline underline-offset-4 hover:text-ink"
      >
        {p.link.label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  )
}
