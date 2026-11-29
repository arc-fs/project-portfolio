import Coin from '../components/Coin'
import { profile } from '../data/profile'

export default function Hero() {
  // On desktop the hero fills the screen below the nav: 4rem in min-h matches the nav's h-16 in Nav.tsx.
  // The "hero" id is also used by FloatingCoin to know when the hero has left the screen.
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-12 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:py-24"
    >
      <div>
        <h1
          id="hero-title"
          className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {profile.name}
        </h1>
        <p className="mt-5 text-xl text-neutral-600 dark:text-neutral-300">{profile.role}</p>
        <p className="mt-6 max-w-prose text-lg leading-relaxed text-neutral-700 dark:text-neutral-400">
          {profile.intro}
        </p>
      </div>
      {/* Coin sits above the text until desktop; DOM keeps the heading first for screen readers. */}
      <div className="order-first justify-self-center lg:order-none">
        <Coin />
      </div>
    </section>
  )
}
