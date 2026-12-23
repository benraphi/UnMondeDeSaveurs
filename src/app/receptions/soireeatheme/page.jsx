import MenuPage from '../../../components/MenuPage.jsx'
import { soireesATheme } from '../../../data/menus.js'

export const metadata = {
  title: 'Soirées à thème en livraison',
  description: 'Menus pour soirées à thème, dont la soirée flamande, livrés dans le Nord à partir de 15 personnes par le traiteur Christophe Bonvalet.'
}

export default function SoireeATheme () {
  return <MenuPage menu={soireesATheme} />
}
