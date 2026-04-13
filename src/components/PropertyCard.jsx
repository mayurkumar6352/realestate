import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Bed, Bath, Maximize2, Heart } from 'lucide-react'
import { formatPrice, formatArea } from '../utils/helpers'
import { useFavorites } from '../hooks/useFavorites'

export default function PropertyCard({ property, index = 0 }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const [imgError, setImgError] = useState(false)
  const fav = isFavorite(property.id)
  const delay = Math.min(index * 80, 400)

  return (
    <div
      className="group bg-white card-hover shadow-luxury animate-fade-up opacity-0"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={imgError ? 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80' : property.images[0]}
          alt={property.title}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Status Badge */}
        <div className="absolute top-4 left-4">
          <span className={`text-[10px] font-mono tracking-[0.15em] uppercase px-3 py-1.5 font-medium ${
            property.status === 'For Rent' ? 'bg-blue-600 text-white' : 'bg-obsidian text-cream'
          }`}>
            {property.status}
          </span>
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => { e.preventDefault(); toggleFavorite(property.id) }}
          className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm flex items-center justify-center transition-all duration-200 hover:bg-white hover:scale-110"
          aria-label="Toggle favorite"
        >
          <Heart
            size={16}
            strokeWidth={1.5}
            className={`transition-colors duration-200 ${fav ? 'fill-gold text-gold' : 'text-obsidian/70'}`}
          />
        </button>

        {/* Type badge */}
        <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-[10px] font-mono tracking-widest text-cream/90 uppercase">{property.type}</span>
        </div>
      </div>

      {/* Content */}
      <Link to={`/property/${property.id}`} className="block p-5">
        {/* Price */}
        <div className="flex items-baseline justify-between mb-2">
          <span className="font-display text-2xl font-light text-obsidian tracking-tight">
            {formatPrice(property.price, property.status)}
          </span>
          <span className="text-xs font-mono text-gold/80 tracking-wider">{property.yearBuilt}</span>
        </div>

        {/* Title */}
        <h3 className="font-body font-medium text-obsidian text-base mb-2 leading-snug line-clamp-1 group-hover:text-gold transition-colors duration-200">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 mb-4">
          <MapPin size={12} strokeWidth={1.5} className="text-gold flex-shrink-0" />
          <span className="text-xs text-obsidian/50 tracking-wide">{property.location}</span>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100 mb-4" />

        {/* Stats */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-1.5">
            <Bed size={14} strokeWidth={1.5} className="text-obsidian/40" />
            <span className="text-xs font-medium text-obsidian/70">{property.beds} <span className="font-normal text-obsidian/40">Beds</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath size={14} strokeWidth={1.5} className="text-obsidian/40" />
            <span className="text-xs font-medium text-obsidian/70">{property.baths} <span className="font-normal text-obsidian/40">Baths</span></span>
          </div>
          <div className="flex items-center gap-1.5 ml-auto">
            <Maximize2 size={12} strokeWidth={1.5} className="text-obsidian/40" />
            <span className="text-xs font-medium text-obsidian/70">{formatArea(property.area)} <span className="font-normal text-obsidian/40">ft²</span></span>
          </div>
        </div>
      </Link>
    </div>
  )
}
