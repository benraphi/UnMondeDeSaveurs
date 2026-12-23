import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import '../style.css'

// Titre et description par défaut. Chaque page définit les siens dans son page.jsx.
export const metadata = {
  title: {
    default: 'Un monde de saveurs - Christophe Bonvalet, traiteur dans le Nord',
    template: '%s - Un monde de saveurs'
  },
  description: 'Christophe Bonvalet, traiteur dans le Nord : plats en livraison, cocktails, buffets froids, soirées à thème et vente à emporter.',
  icons: { icon: '/static/img/restaurant.png' },
  verification: { google: 'eXolQBErmzj0WrUFGBPwNMB4fpNGT-dwoKLmI7sCwXc' }
}

export default function RootLayout ({ children }) {
  return (
    <html lang="fr">
      <body>
        <div className="site">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}
