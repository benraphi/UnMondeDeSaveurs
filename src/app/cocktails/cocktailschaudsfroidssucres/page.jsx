import MenuPage from '../../../components/MenuPage.jsx'
import { cocktailsChaudsFroidsSucres } from '../../../data/menus.js'

export const metadata = {
  title: 'Cocktails chauds, froids et sucrés',
  description: 'Cocktails chauds, froids et sucrés en livraison dans le Nord : mini quiches, mini pizzas, flamiches et autres pièces par Christophe Bonvalet, traiteur.'
}

export default function CocktailsChaudsFroidsSucres () {
  return <MenuPage menu={cocktailsChaudsFroidsSucres} />
}
