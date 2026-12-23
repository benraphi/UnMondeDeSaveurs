import MenuPage from '../../../components/MenuPage.jsx'
import { repasDinatoire } from '../../../data/menus.js'

export const metadata = {
  title: 'Repas dînatoire en livraison',
  description: 'Repas dînatoire livré sans supplément dans le Nord : mises en bouche, coupelles garnies, petits pains garnis et plaisirs sucrés par Christophe Bonvalet.'
}

export default function RepasDinatoire () {
  return <MenuPage menu={repasDinatoire} />
}
