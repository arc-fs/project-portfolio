import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

export default function Nav() {
  // index.html already set the class before render; read it instead of recomputing.
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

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
          href="#top"
          className="rounded font-serif text-xl font-semibold tracking-tight"
        >
          Cag<span className="text-accent">Lo</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Main">
            {[
              ['#about', 'About'],
              ['#projects', 'Projects'],
              ['#contact', 'Contact'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded px-2 py-2 text-sm text-muted transition-colors hover:text-ink sm:px-3"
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
