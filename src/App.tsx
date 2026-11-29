import FloatingCoin from './components/FloatingCoin'
import Nav from './components/Nav'
import About from './sections/About'
import Hero from './sections/Hero'
import Projects from './sections/Projects'

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
      </main>
      <FloatingCoin />
    </>
  )
}

export default App
