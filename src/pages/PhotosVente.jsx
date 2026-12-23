import { useEffect, useRef, useState } from 'react'
import { photos } from '../data/photos.js'
import { imageUrl } from '../image.js'

function PhotoViewer ({ index, onMove, onClose }) {
  const viewer = useRef(null)
  const photo = photos[index]

  // Place le focus dans la visionneuse à l'ouverture, et le rend à la fermeture.
  useEffect(() => {
    const opener = document.activeElement
    viewer.current.focus()
    return () => opener.focus()
  }, [])

  // La touche Tab reste dans la visionneuse tant qu'elle est ouverte.
  const trapFocus = (event) => {
    event.preventDefault()
    const buttons = [...viewer.current.querySelectorAll('button')]
    const current = buttons.indexOf(document.activeElement)
    const next = event.shiftKey
      ? (current <= 0 ? buttons.length - 1 : current - 1)
      : (current + 1) % buttons.length
    buttons[next].focus()
  }

  const onKeyDown = (event) => {
    if (event.key === 'Escape') onClose()
    if (event.key === 'ArrowLeft') onMove(-1)
    if (event.key === 'ArrowRight') onMove(1)
    if (event.key === 'Tab') trapFocus(event)
  }

  return (
    <div
      ref={viewer}
      className="viewer"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
    >
      <button type="button" className="viewer-close" aria-label="Fermer" onClick={onClose}>✕</button>
      <button type="button" className="viewer-prev" aria-label="Photo précédente" onClick={() => onMove(-1)}>‹</button>
      <figure>
        <img src={imageUrl(photo.file)} alt={photo.title} />
        <figcaption>{photo.title} ({index + 1}/{photos.length})</figcaption>
      </figure>
      <button type="button" className="viewer-next" aria-label="Photo suivante" onClick={() => onMove(1)}>›</button>
    </div>
  )
}

export default function PhotosVente () {
  const [current, setCurrent] = useState(null)
  const move = (step) => setCurrent(index => (index + step + photos.length) % photos.length)

  return (
    <div className="content wide">
      <h1>Vente à emporter</h1>
      <ul className="gallery">
        {photos.map((photo, index) => (
          <li key={photo.file}>
            <button type="button" onClick={() => setCurrent(index)}>
              <img src={imageUrl(photo.file)} alt={photo.title} loading="lazy" />
              <span>{photo.title}</span>
            </button>
          </li>
        ))}
      </ul>
      {current !== null && (
        <PhotoViewer index={current} onMove={move} onClose={() => setCurrent(null)} />
      )}
    </div>
  )
}
