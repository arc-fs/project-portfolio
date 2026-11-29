import FloatingCoin from './components/FloatingCoin'
import Nav from './components/Nav'
import About from './sections/About'
import Hero from './sections/Hero'

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        {/* TEMPORARY: scroll room below About (FloatingCoin, the About coin's last chapter). Replace with Projects. */}
        <section
          aria-label="Temporary placeholder"
          className="mx-auto min-h-[150svh] max-w-6xl border-t border-dashed border-line px-6 py-24 text-center text-muted"
        >
          <p>Temporary placeholder — more sections coming soon.</p>
        </section>
      </main>
      <FloatingCoin />
    </>
  )
}

export default App
