import PhotoGallery from '../../components/PhotoGallery.jsx'

export const metadata = {
  title: 'Photos des produits',
  description: 'Photos des produits de Christophe Bonvalet, traiteur dans le Nord : plateaux apéritif, macarons, terrines, soupes, pâtisseries et mignardises.'
}

export default function PhotosVente () {
  return (
    <div className="content wide">
      <h1>Vente à emporter</h1>
      <PhotoGallery />
    </div>
  )
}
