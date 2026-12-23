import MenuPage from '../../components/MenuPage.jsx'
import { platsEnLivraison } from '../../data/menus.js'

export const metadata = {
  title: 'Plats en livraison',
  description: 'Entrées et plats cuisinés en livraison dans le Nord par Christophe Bonvalet, traiteur : terrines, rillettes, feuillantines et autres recettes.'
}

export default function PlatsEnLivraison () {
  return <MenuPage menu={platsEnLivraison} />
}
