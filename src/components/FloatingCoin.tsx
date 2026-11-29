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
      className={`fixed right-5 bottom-5 z-30 size-14 rounded-full bg-linear-to-br from-zinc-100 via-zinc-300 to-zinc-400 p-1 shadow-lg ring-2 ring-gold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none sm:size-16 ${
        visible ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <img
        src={profile.portrait}
        alt=""
        className="size-full rounded-full object-cover object-[50%_28%]"
      />
    </a>
  )
}
