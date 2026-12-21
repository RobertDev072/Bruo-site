import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Diensten from './components/Diensten.jsx'
import Werk from './components/Werk.jsx'
import Werkgebied from './components/Werkgebied.jsx'
import Offerte from './components/Offerte.jsx'
import Footer from './components/Footer.jsx'
import Gallery from './components/Gallery.jsx'
import { photos, galleryPage } from './data/pages.js'

function Service({ page }) {
  const [image, caption] = photos[page.photo]
  return <article className="container section split service">
    <div>
      <a href="/#diensten" className="back">← Alle diensten</a>
      <h1>{page.name}</h1>
      <p className="label">Alkmaar en Heerhugowaard</p>
      <p className="lead">{page.intro}</p>
      <a className="btn" href="#offerte">Gratis offerte aanvragen</a>
    </div>
    <div>
      <figure>
        <img src={`/media/${image}.jpg`} alt={caption} />
        <figcaption>{caption}</figcaption>
      </figure>
      <h2>{page.heading}</h2>
      <p>{page.body}</p>
    </div>
  </article>
}

export default function App({ page }) {
  return <>
    <Header />
    <main>
      {page.slug === galleryPage.slug ? <Gallery /> : page.slug ? <Service page={page} /> : <><Hero /><Diensten /><Werk /><Werkgebied /></>}
      {page.questions && <section id="waarom" className="container section split faq">
        <div><p className="label">Voor je aanvraag</p><h2>Veelgestelde vragen</h2></div>
        <div>{page.questions.map(([q, a]) =>
          <details key={q}><summary>{q}</summary><p>{a}</p></details>
        )}</div>
      </section>}
      <Offerte dienst={page.form} />
    </main>
    <Footer />
  </>
}
