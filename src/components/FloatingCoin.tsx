import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

export default function FloatingCoin() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    // Show once less than 20% of the hero is on screen ("mostly left the viewport").
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio < 0.2),
      { threshold: [0, 0.2] },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <a
      href="#top"
      aria-label="Back to top"
      inert={!visible} // hidden coin can't be tabbed to or read out
      className={`group fixed right-5 bottom-5 z-30 size-14 rounded-full bg-linear-to-br from-zinc-100 via-zinc-300 to-zinc-400 p-1 shadow-lg ring-2 ring-gold transition duration-300 motion-reduce:transition-none sm:size-16 ${
        visible ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <img
        src={profile.portrait}
        alt=""
        className="portrait-crop size-full rounded-full object-cover"
      />
      {/* A visible label on hover and keyboard focus; the link's aria-label already says it to screen readers. */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 rounded-full border border-line bg-stage/90 px-3 py-1 text-sm whitespace-nowrap text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
      >
        Back to top
      </span>
    </a>
  )
}
