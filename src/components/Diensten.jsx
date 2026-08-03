import {
  IconPanelen, IconBatterij, IconLaadpaal,
  IconMeterkast, IconVerlichting, IconOnderhoud,
} from './icons.jsx'

const DIENSTEN = [
  { Icon: IconPanelen, titel: 'Zonnepanelen', tekst: 'Full-black panelen strak op je dak, optimaal rendement en netjes weggewerkte bekabeling.' },
  { Icon: IconBatterij, titel: 'Thuisbatterijen', tekst: "Sla je opgewekte stroom op en gebruik 'm wanneer jij wilt. Installatie van o.a. SolaX Power en Alpha ESS." },
  { Icon: IconLaadpaal, titel: 'Laadpalen', tekst: 'Laad je elektrische auto thuis, veilig en snel. Advies, plaatsing en aansluiting van A tot Z.' },
  { Icon: IconMeterkast, titel: 'Meterkast & groepenkast', tekst: 'Uitbreiden, vernieuwen of veilig maken van je groepenkast — volgens de laatste normen.' },
  { Icon: IconVerlichting, titel: 'Verlichting', tekst: 'Sfeervolle en energiezuinige LED-verlichting, binnen en buiten, slim te bedienen.' },
  { Icon: IconOnderhoud, titel: 'Storingen & onderhoud', tekst: 'Een storing of onduidelijke installatie? Snel opgelost door een elektricien die het netjes achterlaat.' },
]

export default function Diensten() {
  return (
    <section className="section" id="diensten">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="section-eyebrow">Onze diensten</p>
          <h2 className="section-title">Alles voor slimme, duurzame stroom</h2>
          <p className="section-lead">Eén vakman voor het complete plaatje — van opwekken en opslaan tot verbruiken en beveiligen.</p>
        </div>

        <div className="cards-grid" data-stagger="90">
          {DIENSTEN.map(({ Icon, titel, tekst }) => (
            <article className="card service-card" key={titel} data-reveal="up">
              <div className="card-icon"><Icon /></div>
              <h3>{titel}</h3>
              <p>{tekst}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
