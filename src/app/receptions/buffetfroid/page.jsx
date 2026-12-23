import MenuPage from '../../../components/MenuPage.jsx'
import { buffetFroid } from '../../../data/menus.js'

export const metadata = {
  title: 'Buffet froid en livraison',
  description: 'Buffets froids livrés dans le Nord à partir de 15 personnes : mises en bouche, crudités et salades composées par le traiteur Christophe Bonvalet.'
}

export default function BuffetFroid () {
  return <MenuPage menu={buffetFroid} />
}
