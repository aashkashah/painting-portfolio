import { useEffect, useState } from 'react'
import GalleryGrid from '../components/GalleryGrid'
import { Painting } from '../types/painting'
import './Home.css'

export default function Home() {
  const [paintings, setPaintings] = useState<Painting[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/paintings')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load paintings')
        return res.json()
      })
      .then((data) => setPaintings(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="page-status">Loading gallery...</p>
  if (error) return <p className="page-status error">{error}</p>

  return (
    <main>
      <div className="home-header">
        <h1>Gallery</h1>
        <p>{paintings.length} painting{paintings.length !== 1 ? 's' : ''}</p>
      </div>
      <GalleryGrid paintings={paintings} />
    </main>
  )
}
