import FloatingCoin from './components/FloatingCoin'
import Nav from './components/Nav'
import Hero from './sections/Hero'

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        {/* TEMPORARY (Phase 1): gives the page scroll height to test FloatingCoin. Replace with real sections in Phase 2. */}
        <section
          aria-label="Temporary placeholder"
          className="mx-auto min-h-[150svh] max-w-6xl border-t border-dashed border-neutral-300 px-6 py-24 text-center text-neutral-500 dark:border-neutral-700"
        >
          <p>Temporary placeholder — more sections coming soon.</p>
        </section>
      </main>
      <FloatingCoin />
    </>
  )
}

export default App
