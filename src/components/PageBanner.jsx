import { imageUrl } from '../image.js'

export default function PageBanner ({ title, image }) {
  const backgroundImage =
    `linear-gradient(rgba(0, 0, 0, .45), rgba(0, 0, 0, .45)), url("${imageUrl(image)}")`

  return (
    <div className="banner" style={{ backgroundImage }}>
      <h1>{title}</h1>
    </div>
  )
}
