import { useState } from 'react'
import { CONFIG, whatsappUrl, mailtoUrl } from '../data/config.js'
import { IconWhatsApp } from './icons.jsx'

const DIENSTEN = [
  'Zonnepanelen',
  'Thuisbatterij',
  'Zonnepanelen + thuisbatterij',
  'Laadpaal',
  'Meterkast / groepenkast',
  'Verlichting',
  'Storing / onderhoud',
  'Anders / weet ik nog niet',
]

const LEEG = { naam: '', telefoon: '', email: '', plaats: '', dienst: '', bericht: '' }

// Stelt het offertebericht samen dat naar WhatsApp/e-mail gaat.
function buildBericht(f) {
  const r = [
    'Hallo Bruno, ik wil graag een offerte aanvragen via de website.',
    '',
    `Naam: ${f.naam}`,
    `Telefoon: ${f.telefoon}`,
    f.email && `E-mail: ${f.email}`,
    f.plaats && `Adres/plaats: ${f.plaats}`,
    `Dienst: ${f.dienst}`,
    f.bericht && `Toelichting: ${f.bericht}`,
  ].filter(Boolean)
  return r.join('\n')
}

export default function Offerte() {
  const [f, setF] = useState(LEEG)
  const [errors, setErrors] = useState({})
  const [verzonden, setVerzonden] = useState(false)

  const update = (e) => {
    setF((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }))
  }

  const validate = () => {
    const err = {}
    if (!f.naam.trim()) err.naam = 'Vul je naam in'
    if (!f.telefoon.trim()) err.telefoon = 'Vul je telefoonnummer in'
    if (!f.dienst) err.dienst = 'Kies een dienst'
    setErrors(err)
    return Object.keys(err).length === 0
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const tekst = buildBericht(f)
    window.open(whatsappUrl(tekst), '_blank', 'noopener')
    setVerzonden(true)
  }

  const perMail = (e) => {
    e.preventDefault()
    if (!validate()) return
    window.location.href = mailtoUrl('Offerteaanvraag via website', buildBericht(f))
  }

  return (
    <section className="section" id="offerte">
      <div className="container">
        <div className="offerte-wrap">
          <div className="offerte-intro" data-reveal>
            <p className="section-eyebrow">Gratis &amp; vrijblijvend</p>
            <h2 className="section-title">Vraag je offerte aan</h2>
            <p className="section-lead">
              Vul je gegevens in en klik op verzenden. Je WhatsApp opent met alles al ingevuld —
              je hoeft alleen nog op verzenden te tikken. Bruno neemt zo snel mogelijk contact op.
            </p>
            <ul className="offerte-benefits">
              <li>Binnen 1 werkdag reactie</li>
              <li>Persoonlijk advies op maat</li>
              <li>Geen kosten, geen verplichtingen</li>
            </ul>
            <div className="offerte-direct">
              <a className="btn btn-whatsapp" href={whatsappUrl('Hallo Bruno, ik heb een vraag over jullie diensten.')} target="_blank" rel="noreferrer">
                <IconWhatsApp aria-hidden="true" /> Direct appen
              </a>
              <a className="offerte-mail" href={mailtoUrl('Vraag via website', '')}>of stuur een e-mail</a>
            </div>
          </div>

          <form className="offerte-form card" onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="f-naam">Naam <span>*</span></label>
              <input id="f-naam" name="naam" type="text" autoComplete="name" value={f.naam} onChange={update}
                     className={errors.naam ? 'invalid' : ''} placeholder="Voor- en achternaam" />
              {errors.naam && <small className="err">{errors.naam}</small>}
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="f-tel">Telefoon <span>*</span></label>
                <input id="f-tel" name="telefoon" type="tel" autoComplete="tel" value={f.telefoon} onChange={update}
                       className={errors.telefoon ? 'invalid' : ''} placeholder="06 12 34 56 78" />
                {errors.telefoon && <small className="err">{errors.telefoon}</small>}
              </div>
              <div className="field">
                <label htmlFor="f-email">E-mail</label>
                <input id="f-email" name="email" type="email" autoComplete="email" value={f.email} onChange={update}
                       placeholder="jij@voorbeeld.nl" />
              </div>
            </div>

            <div className="field">
              <label htmlFor="f-plaats">Adres / plaats</label>
              <input id="f-plaats" name="plaats" type="text" autoComplete="address-level2" value={f.plaats} onChange={update}
                     placeholder="Straat + plaats" />
            </div>

            <div className="field">
              <label htmlFor="f-dienst">Waar kan Bruno mee helpen? <span>*</span></label>
              <select id="f-dienst" name="dienst" value={f.dienst} onChange={update}
                      className={errors.dienst ? 'invalid' : ''}>
                <option value="" disabled>Kies een dienst…</option>
                {DIENSTEN.map((d) => <option key={d}>{d}</option>)}
              </select>
              {errors.dienst && <small className="err">{errors.dienst}</small>}
            </div>

            <div className="field">
              <label htmlFor="f-bericht">Toelichting</label>
              <textarea id="f-bericht" name="bericht" rows="4" value={f.bericht} onChange={update}
                        placeholder="Vertel kort over je situatie, wensen of vragen…" />
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-block">
              Verstuur via WhatsApp
            </button>

            {verzonden && (
              <p className="form-sent">
                ✓ WhatsApp is geopend. Zie je het niet? <a href="#" onClick={onSubmit}>Klik hier</a> of{' '}
                <a href="#" onClick={perMail}>stuur per e-mail</a>.
              </p>
            )}
            <p className="form-privacy">
              Door te verzenden open je WhatsApp met je bericht. Je gegevens worden{' '}
              <strong>niet</strong> op deze website opgeslagen.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
