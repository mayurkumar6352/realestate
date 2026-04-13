import { Link } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'
import PropertyCard from '../components/PropertyCard'
import { useFavorites } from '../hooks/useFavorites'
import { useProperties } from '../hooks/useProperties'

export default function FavoritesPage() {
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
            <span className="section-label">Saved Properties</span>
          </div>
          <div className="flex items-center gap-4">
            <h1 className="display-heading text-4xl md:text-5xl text-cream">
              Your <em className="italic text-gold">Favorites</em>
            </h1>
            {saved.length > 0 && (
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <span className="font-mono text-obsidian font-medium text-sm">{saved.length}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        {saved.length === 0 ? (
          <div className="text-center py-24 flex flex-col items-center">
            <div className="w-20 h-20 border border-gold/20 flex items-center justify-center mb-6">
              <Heart size={32} strokeWidth={1} className="text-gold/40" />
            </div>
            <h2 className="font-display text-3xl font-light text-obsidian mb-3">No saved properties yet</h2>
            <p className="text-obsidian/50 text-sm mb-8 max-w-xs text-center leading-relaxed">
              Tap the heart icon on any listing to save properties you love.
            </p>
            <Link to="/listings" className="btn-primary inline-flex items-center gap-2">
              Browse Listings
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        ) : (
          <>
            <p className="text-obsidian/40 text-sm font-mono mb-8">{saved.length} saved {saved.length === 1 ? 'property' : 'properties'}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {saved.map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
