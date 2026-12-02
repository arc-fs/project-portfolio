import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

const links = [
  ['about', 'About'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
]

export default function Nav() {
  // index.html already set the class before render; read it instead of recomputing.
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [active, setActive] = useState<string | null>(null)

  // The section crossing a thin band across the middle of the screen is the one being read.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => setActive((a) => (e.isIntersecting ? e.target.id : a === e.target.id ? null : a))),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    links.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // The 'theme' key and 'dark' class must match the script in index.html that applies them on load.
  function toggleTheme() {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
    setDark(next)
  }

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-stage/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-30 focus:rounded focus:border focus:border-line focus:bg-stage focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <a
          href="#top"
          className="rounded font-serif text-xl font-semibold tracking-tight"
        >
          Cag<span className="text-accent">Lo</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Main">
            {links.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className="rounded px-2 py-2 text-sm text-muted transition-colors hover:text-ink sm:px-3 aria-[current=location]:text-ink aria-[current=location]:underline aria-[current=location]:decoration-accent aria-[current=location]:decoration-2 aria-[current=location]:underline-offset-8"
              >
                {label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="rounded-full p-2 text-muted transition-colors hover:bg-ink/10 hover:text-accent"
          >
            {dark ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  )
}
