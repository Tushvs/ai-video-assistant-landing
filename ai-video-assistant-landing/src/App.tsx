import './index.css'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Pipeline from './components/Pipeline'
import Features from './components/Features'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-bg font-body text-ink">
      <Nav />
      <main>
        <Hero />
        <Pipeline />
        <Features />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
