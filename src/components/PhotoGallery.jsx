'use client'

import { useRef, useState } from 'react'
import { photos } from '../data/photos.js'
import { imageUrl, thumbnailUrl } from '../image.js'

export default function PhotoGallery () {
  const viewer = useRef(null)
  const [current, setCurrent] = useState(null)
  const photo = photos[current]

  const open = (index) => {
    setCurrent(index)
    viewer.current.showModal()
  }
  const close = () => viewer.current.close()
  const move = (step) => setCurrent(index => (index + step + photos.length) % photos.length)

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }

  return (
    <>
      <ul className="gallery">
        {photos.map((photo, index) => (
          <li key={photo.file}>
            <button type="button" onClick={() => open(index)}>
              <img src={thumbnailUrl(photo.file)} alt={photo.title} loading="lazy" />
              <span>{photo.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={viewer}
        className="viewer"
        aria-label={photo?.title}
        onKeyDown={onKeyDown}
        onClick={event => { if (event.target === event.currentTarget) close() }}
        onClose={() => setCurrent(null)}
      >
        {photo && (
          <>
            <button type="button" className="viewer-close" aria-label="Fermer" onClick={close}>✕</button>
            <button type="button" className="viewer-prev" aria-label="Photo précédente" onClick={() => move(-1)}>‹</button>
            <figure>
              <img key={photo.file} src={imageUrl(photo.file)} alt={photo.title} />
              <figcaption>{photo.title} ({current + 1}/{photos.length})</figcaption>
            </figure>
            <button type="button" className="viewer-next" aria-label="Photo suivante" onClick={() => move(1)}>›</button>
          </>
        )}
      </dialog>
    </>
  )
}
