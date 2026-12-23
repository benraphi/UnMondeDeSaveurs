import PageBanner from '../../components/PageBanner.jsx'

export const metadata = {
  title: 'Vente à emporter à Comines',
  description: 'Terrines, conserves, soupes, confitures et biscuits de Christophe Bonvalet à emporter le samedi matin chez Mon panier des champs, à Comines.'
}

export default function VenteAEmporter () {
  return (
    <div>
      <PageBanner title="Vente à emporter" image="pages/vitrine.jpg" />
      <div className="content">
        <p>
          <strong>Un Monde de Saveurs vous propose de retrouver ses produits à{' '}
          <a href="https://www.facebook.com/Monpanierdeschamps">Mon panier des champs Comines et Linselles France</a>{' '}
          tous les samedis de 8h à 12h au 747 chemin du grand Perne à Wervicq 59560 Comines.</strong>
        </p>
        <p>Au grand hangar vert avec parking. A 600 mètres du rond-point de la Louche.</p>
        <p><strong>Paiement par chèque ou espèces.</strong></p>
        <p>
          <strong>Vous pouvez me suivre sur ma page{' '}
          <a href="https://www.facebook.com/unmondedesaveurs">facebook</a></strong>
        </p>

        <h2>Voici ce que je propose cette semaine :</h2>

        <h3>Côté salé</h3>
        <ul className="dishes">
          <li>Conserve de terrine de faisan, de canard, de perdrix, de lièvre et de lapin.</li>
          <li>Conserve de rillette de porc, lapin, de lièvre, et volailles.</li>
          <li>
            Conserve de terrine ou rillette de 300g à 10€ dont 3€ de consigne pour le bocal qui vous
            seront restitué lors du retour de celui-ci.
          </li>
          <li>
            Conserve de sauce bolognaise de 400g à 8€, ou marengo de porc de 450g à 16€ , ou carbonnade
            de bœuf de 450g à 19€, ou potjewleesch de 450g à 14€ dont 3€ de consigne pour le bocal qui
            vous seront restitué lors du retour de celui-ci.
          </li>
          <li>
            Bocal de soupe à l’oignon, ou velouté aux 5 légumes, ou velouté aux champignons ou velouté
            de butternut chataîgnes ou soupe de tomate céléri ou soupe de courgettes à 4,50€, ou velouté
            d’asperges à 8,50€ dont 1€ de consigne pour le bocal qui vous seront restitué lors du retour
            de celui-ci.
          </li>
        </ul>

        <h3>Côté sucré</h3>
        <ul className="dishes">
          <li>
            Confiture de prunes, mirabelle, fraise, rhubarbe, griotte, framboises, figues et gelée de
            pomme à 5€ dont 1€ de consigne pour le bocal qui vous sera restitué lors du retour de
            celui-ci.
          </li>
          <li>
            Sachet de 10 cookies aux pépites de chocolat, et sachet de 10 spritz nappés au chocolat à
            3€.
          </li>
        </ul>

        <p className="note">
          <strong>N’hésitez pas à passer commande par mail avant le vendredi 18h, et retirer votre
          commande le samedi à Mon panier des champs Comines et Linselles France.</strong>
        </p>
      </div>
    </div>
  )
}
