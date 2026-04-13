import { Link } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'
import { useFavorites } from '../hooks/useFavorites'
import { useProperties } from '../hooks/useProperties'
import PropertyCard from '../components/PropertyCard'

export default function Favorites() {
  const { favorites } = useFavorites()
  const { allProperties } = useProperties()
  const saved = allProperties.filter((p) => favorites.includes(p.id))

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Header */}
      <div className="bg-obsidian py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="gold-line" />
            <span className="section-label text-gold">Saved</span>
          </div>
          <h1 className="display-heading text-4xl md:text-5xl text-cream mb-2">
            Your <span className="italic text-gold">Favorites</span>
          </h1>
          <p className="text-cream/40 text-sm font-body">{saved.length} {saved.length === 1 ? 'property' : 'properties'} saved</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        {saved.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {saved.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
          </div>
        ) : (
          <div className="text-center py-28">
            <div className="w-20 h-20 border border-gray-200 flex items-center justify-center mx-auto mb-6">
              <Heart size={28} strokeWidth={1} className="text-obsidian/20" />
            </div>
            <h2 className="font-display text-3xl text-obsidian/40 font-light mb-3">No saved properties yet</h2>
            <p className="text-sm text-obsidian/30 mb-8 max-w-sm mx-auto">
              Browse our listings and save properties you love — they'll appear here.
            </p>
            <Link to="/listings" className="btn-primary inline-flex items-center gap-2">
              Explore Listings <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
