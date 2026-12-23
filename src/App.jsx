import { useEffect } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import Home from './pages/Home.jsx'
import MenuPage from './pages/MenuPage.jsx'
import VenteAEmporter from './pages/VenteAEmporter.jsx'
import PhotosVente from './pages/PhotosVente.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import * as menus from './data/menus.js'

// Remonte en haut de page quand on suit un lien. Avec le bouton « Précédent »,
// le navigateur retrouve lui-même la position.
function useScrollToTop () {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])
}

export default function App () {
  useScrollToTop()

  return (
    <div className="site">
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cocktails/cocktailsdinatoires" element={<MenuPage menu={menus.cocktailDinatoire} />} />
          <Route path="/cocktails/misesenbouche" element={<MenuPage menu={menus.misesEnBouche} />} />
          <Route path="/cocktails/cocktailschaudsfroidssucres" element={<MenuPage menu={menus.cocktailsChaudsFroidsSucres} />} />
          <Route path="/cocktails/repasdinatoire" element={<MenuPage menu={menus.repasDinatoire} />} />
          <Route path="/receptions/buffetfroid" element={<MenuPage menu={menus.buffetFroid} />} />
          <Route path="/receptions/soireeatheme" element={<MenuPage menu={menus.soireesATheme} />} />
          <Route path="/servicetraiteur" element={<MenuPage menu={menus.platsEnLivraison} />} />
          <Route path="/venteaemporter" element={<VenteAEmporter />} />
          <Route path="/photosvente" element={<PhotosVente />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}
