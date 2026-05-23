import { Painting } from '../types/painting'
import PaintingCard from './PaintingCard'
import './GalleryGrid.css'

interface Props {
  paintings: Painting[]
}

export default function GalleryGrid({ paintings }: Props) {
  if (paintings.length === 0) {
    return <p className="gallery-empty">No paintings yet — add some to paintings.json!</p>
  }

  return (
    <div className="gallery-grid">
      {paintings.map((p) => (
        <PaintingCard key={p.id} painting={p} />
      ))}
    </div>
  )
}
