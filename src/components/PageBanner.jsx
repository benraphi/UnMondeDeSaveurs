import { imageUrl } from '../image.js'

export default function PageBanner ({ title, image }) {
  return (
    <div className="banner" style={{ backgroundImage: `url("${imageUrl(image)}")` }}>
      <h1>{title}</h1>
    </div>
  )
}
