import { Painting } from '../types/painting'
import './PaintingCard.css'

interface Props {
  painting: Painting
}

export default function PaintingCard({ painting }: Props) {
  return (
    <div className="painting-card">
      <div className="painting-image-wrap">
        <img
          src={`/api/images/${painting.imageFile}`}
          alt={painting.title}
          loading="lazy"
        />
      </div>
      <div className="painting-info">
        <h3>{painting.title}</h3>
        <p>{painting.medium} &middot; {painting.year}</p>
        <p className="painting-dimensions">{painting.dimensions}</p>
      </div>
    </div>
  )
}
