import MenuPage from '../../../components/MenuPage.jsx'
import { cocktailDinatoire } from '../../../data/menus.js'

export const metadata = {
  title: 'Cocktail dînatoire en livraison',
  description: 'Cocktail dînatoire livré dans le Nord par le traiteur Christophe Bonvalet : mises en bouche, plats dînatoires chauds et desserts au choix, à partir de 15 personnes.'
}

export default function CocktailDinatoire () {
  return <MenuPage menu={cocktailDinatoire} />
}
