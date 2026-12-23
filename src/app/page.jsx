import PageBanner from '../components/PageBanner.jsx'

export default function Home () {
  return (
    <div>
      <PageBanner title="Un monde de saveurs" image="ImageFond2.jpg" />
      <div className="content intro-home">
        <p>
          Chef de cuisine renommé durant 15 ans au restaurant Alcide à Lille puis chef de
          cuisine à domicile pendant 14 ans, Christophe Bonvalet vous emmène dans un
          monde de saveurs.
        </p>
        <p>
          Laissez-vous tenter par ce chef qui harmonise au fil des saisons plaisirs gustatifs
          et raffinement.
        </p>
        <p>
          Des plats à emporter aux repas en livraison, Christophe Bonvalet vous étonnera
          par la fraîcheur et l’originalité de ses produits.
        </p>
      </div>
    </div>
  )
}
