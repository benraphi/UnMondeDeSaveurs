import MenuPage from '../../../components/MenuPage.jsx'
import { misesEnBouche } from '../../../data/menus.js'

export const metadata = {
  title: 'Mises en bouche pour l’apéritif',
  description: 'Mises en bouche livrées sans supplément dans le Nord pour un apéritif original, par le traiteur Christophe Bonvalet.'
}

export default function MisesEnBouche () {
  return <MenuPage menu={misesEnBouche} />
}
