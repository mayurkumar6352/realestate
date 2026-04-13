import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  MapPin, Bed, Bath, Maximize2, Heart, ArrowLeft,
  ChevronLeft, ChevronRight, Calendar, Car, Phone,
  CheckCircle, Share2, ArrowRight
} from 'lucide-react'
import { useProperties } from '../hooks/useProperties'
import { useFavorites } from '../hooks/useFavorites'
import { formatPrice, formatArea } from '../utils/helpers'
import PropertyCard from '../components/PropertyCard'

export default function PropertyDetail() {
  const { id } = useParams()
  const { allProperties } = useProperties()
  const { isFavorite, toggleFavorite } = useFavorites()
  const navigate = useNavigate()

  const property = allProperties.find((p) => p.id === Number(id))
  const [imgIndex, setImgIndex] = useState(0)
  const [imgError, setImgError] = useState({})
  const [shared, setShared] = useState(false)

  if (!property) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="font-display text-3xl text-obsidian/40 font-light mb-4">Property not found</h2>
          <Link to="/listings" className="btn-primary">Browse Listings</Link>
        </div>
      </div>
    )
  }

  const fav = isFavorite(property.id)
  const similar = allProperties.filter((p) => p.id !== property.id && (p.type === property.type || p.location.split(',')[1]?.trim() === property.location.split(',')[1]?.trim())).slice(0, 3)

  const prevImg = () => setImgIndex((i) => (i - 1 + property.images.length) % property.images.length)
  const nextImg = () => setImgIndex((i) => (i + 1) % property.images.length)

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {})
    setShared(true)
    setTimeout(() => setShared(false), 2000)
  }

  const getImg = (idx) => imgError[idx]
    ? 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80'
    : property.images[idx]

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-xs font-mono text-obsidian/40 hover:text-gold tracking-wider transition-colors group">
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" /> Back to Listings
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2">
            {/* Image Carousel */}
            <div className="relative aspect-[16/10] overflow-hidden bg-mist group mb-2">
              <img
                key={imgIndex}
                src={getImg(imgIndex)}
                alt={`${property.title} - image ${imgIndex + 1}`}
                onError={() => setImgError((e) => ({ ...e, [imgIndex]: true }))}
                className="w-full h-full object-cover animate-fade-in opacity-0"
                style={{ animationFillMode: 'forwards' }}
              />
              {/* Nav */}
              {property.images.length > 1 && (
                <>
                  <button onClick={prevImg} className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-cream/90 backdrop-blur-sm flex items-center justify-center hover:bg-cream transition-all opacity-0 group-hover:opacity-100 hover:scale-105">
                    <ChevronLeft size={20} strokeWidth={1.5} className="text-obsidian" />
                  </button>
                  <button onClick={nextImg} className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-cream/90 backdrop-blur-sm flex items-center justify-center hover:bg-cream transition-all opacity-0 group-hover:opacity-100 hover:scale-105">
                    <ChevronRight size={20} strokeWidth={1.5} className="text-obsidian" />
                  </button>
                </>
              )}
              {/* Counter */}
              <div className="absolute bottom-4 right-4 bg-obsidian/70 backdrop-blur-sm text-cream text-xs font-mono px-3 py-1.5 tracking-widest">
                {imgIndex + 1} / {property.images.length}
              </div>
              {/* Status */}
              <div className="absolute top-4 left-4">
                <span className={`text-[10px] font-mono tracking-[0.15em] uppercase px-3 py-1.5 font-medium ${property.status === 'For Rent' ? 'bg-blue-600 text-white' : 'bg-obsidian text-cream'}`}>
                  {property.status}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
              {property.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImgIndex(i)}
                  className={`flex-shrink-0 w-20 h-14 overflow-hidden transition-all ${i === imgIndex ? 'ring-2 ring-gold opacity-100' : 'opacity-50 hover:opacity-75'}`}
                >
                  <img src={imgError[i] ? getImg(i) : img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Title + Price */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono text-gold/80 tracking-widest uppercase">{property.type}</span>
                </div>
                <h1 className="display-heading text-3xl md:text-4xl text-obsidian">{property.title}</h1>
                <div className="flex items-center gap-1.5 mt-2">
                  <MapPin size={13} strokeWidth={1.5} className="text-gold" />
                  <span className="text-sm text-obsidian/50">{property.address}</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="font-display text-3xl text-obsidian font-light">{formatPrice(property.price, property.status)}</div>
                <div className="text-xs text-obsidian/40 font-mono mt-1">${Math.round(property.price / property.area).toLocaleString()} / ft²</div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-6 py-6 border-y border-gray-100 mb-8">
              {[
                { icon: Bed, label: `${property.beds} Bedrooms` },
                { icon: Bath, label: `${property.baths} Bathrooms` },
                { icon: Maximize2, label: `${formatArea(property.area)} ft²` },
                { icon: Calendar, label: `Built ${property.yearBuilt}` },
                { icon: Car, label: `${property.parking} Parking` },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon size={16} strokeWidth={1.5} className="text-gold" />
                  <span className="text-sm font-body text-obsidian/70">{label}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="gold-line" />
                <h2 className="text-xs font-mono tracking-[0.2em] text-obsidian/50 uppercase">About This Property</h2>
              </div>
              <p className="text-obsidian/70 leading-relaxed text-base font-body font-light">{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="gold-line" />
                <h2 className="text-xs font-mono tracking-[0.2em] text-obsidian/50 uppercase">Amenities</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2.5">
                    <CheckCircle size={14} strokeWidth={1.5} className="text-gold flex-shrink-0" />
                    <span className="text-sm text-obsidian/70 font-body">{a}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Sticky sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-4">
              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => toggleFavorite(property.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 border text-sm font-body font-medium tracking-wider transition-all ${
                    fav ? 'bg-gold/10 border-gold text-gold' : 'bg-white border-gray-200 text-obsidian hover:border-gold'
                  }`}
                >
                  <Heart size={16} strokeWidth={1.5} className={fav ? 'fill-gold text-gold' : ''} />
                  {fav ? 'Saved' : 'Save'}
                </button>
                <button
                  onClick={handleShare}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 border border-gray-200 bg-white text-sm font-body font-medium tracking-wider hover:border-gold text-obsidian transition-all"
                >
                  <Share2 size={16} strokeWidth={1.5} />
                  {shared ? 'Copied!' : 'Share'}
                </button>
              </div>

              {/* Agent Card */}
              <div className="bg-white border border-gray-100 shadow-luxury p-6">
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={property.agent.photo}
                    alt={property.agent.name}
                    className="w-14 h-14 object-cover rounded-full"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' }}
                  />
                  <div>
                    <div className="font-body font-semibold text-obsidian text-sm">{property.agent.name}</div>
                    <div className="text-xs text-gold font-mono tracking-wider mt-0.5">EstatePrime Agent</div>
                    {property.agent.phone && (
                      <div className="flex items-center gap-1.5 mt-1">
                        <Phone size={11} strokeWidth={1.5} className="text-obsidian/40" />
                        <span className="text-xs text-obsidian/40">{property.agent.phone}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <input type="text" placeholder="Your Name" className="input-field text-sm" />
                  <input type="email" placeholder="Email Address" className="input-field text-sm" />
                  <input type="tel" placeholder="Phone Number" className="input-field text-sm" />
                  <textarea
                    placeholder={`I'm interested in ${property.title}...`}
                    rows={3}
                    className="input-field text-sm resize-none"
                  />
                  <button className="btn-primary w-full text-center flex items-center justify-center gap-2">
                    Request Info <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Quick Stats Card */}
              <div className="bg-obsidian text-cream p-6">
                <div className="text-xs font-mono tracking-widest text-gold mb-4">PROPERTY DETAILS</div>
                <div className="space-y-3">
                  {[
                    ['Type', property.type],
                    ['Status', property.status],
                    ['Year Built', property.yearBuilt],
                    ['Parking', `${property.parking} spaces`],
                    ['Area', `${formatArea(property.area)} ft²`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm">
                      <span className="text-cream/40">{k}</span>
                      <span className="text-cream font-medium">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {similar.length > 0 && (
          <div className="py-16 border-t border-gray-100 mt-12">
            <div className="flex items-center gap-3 mb-10">
              <div className="gold-line" />
              <h2 className="text-xs font-mono tracking-[0.2em] text-obsidian/50 uppercase">Similar Properties</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similar.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
