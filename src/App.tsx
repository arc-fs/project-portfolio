import CoinIntro from './components/CoinIntro'
import FloatingCoin from './components/FloatingCoin'
import Footer from './components/Footer'
import Nav from './components/Nav'
import About from './sections/About'
import Contact from './sections/Contact'
import Hero from './sections/Hero'
import Projects from './sections/Projects'

function App() {
  return (
    <>
      <Nav />
      <main id="main" className="scroll-mt-16">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <FloatingCoin />
      <CoinIntro />
    </>
  )
}

export default App
