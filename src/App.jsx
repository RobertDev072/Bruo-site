import useReveal from './hooks/useReveal.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Diensten from './components/Diensten.jsx'
import Werk from './components/Werk.jsx'
import InstaFeed from './components/InstaFeed.jsx'
import Waarom from './components/Waarom.jsx'
import Werkgebied from './components/Werkgebied.jsx'
import Offerte from './components/Offerte.jsx'
import Footer from './components/Footer.jsx'
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx'

export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Diensten />
        <Werk />
        <InstaFeed />
        <Waarom />
        <Werkgebied />
        <Offerte />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
