import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  MapPin, Bed, Bath, Maximize2, Heart, ArrowLeft, ChevronLeft, ChevronRight,
  Car, Calendar, Phone, CheckCircle2, Share2, X
} from 'lucide-react'
import { useProperties } from '../hooks/useProperties'
import { useFavorites } from '../hooks/useFavorites'
import { formatPrice, formatArea } from '../utils/helpers'
import PropertyCard from '../components/PropertyCard'

export default function PropertyDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { allProperties } = useProperties()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [activeImg, setActiveImg] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const property = allProperties.find((p) => p.id === Number(id))
  if (!property) return (
    <div className="min-h-screen flex flex-col items-center justify-center pt-20 bg-cream">
      <p className="font-display text-3xl text-obsidian/30 mb-4">Property not found</p>
      <Link to="/listings" className="btn-outline text-sm">Browse Listings</Link>
    </div>
  )

  const similar = allProperties.filter((p) => p.id !== property.id && p.type === property.type).slice(0, 3)
  const fav = isFavorite(property.id)

  const prevImg = () => setActiveImg((i) => (i === 0 ? property.images.length - 1 : i - 1))
  const nextImg = () => setActiveImg((i) => (i === property.images.length - 1 ? 0 : i + 1))

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-cream pt-18">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 pb-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-xs font-mono tracking-wider text-obsidian/50 hover:text-gold transition-colors uppercase"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          Back
        </button>
      </div>

      {/* IMAGE GALLERY */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 h-[480px] lg:h-[560px]">
          {/* Main */}
          <div className="lg:col-span-3 relative overflow-hidden cursor-pointer group" onClick={() => setLightbox(true)}>
            <img
              src={property.images[activeImg]}
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/10 transition-colors duration-300" />
            {/* Nav arrows */}
            {property.images.length > 1 && (
              <>
                <button onClick={(e) => { e.stopPropagation(); prevImg() }} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-luxury opacity-0 group-hover:opacity-100">
                  <ChevronLeft size={18} strokeWidth={1.5} />
                </button>
                <button onClick={(e) => { e.stopPropagation(); nextImg() }} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-luxury opacity-0 group-hover:opacity-100">
                  <ChevronRight size={18} strokeWidth={1.5} />
                </button>
              </>
            )}
            <div className="absolute bottom-4 right-4 bg-obsidian/70 backdrop-blur-sm text-cream text-xs font-mono px-3 py-1.5 tracking-wider">
              {activeImg + 1} / {property.images.length}
            </div>
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-obsidian text-[10px] font-mono tracking-widest uppercase px-3 py-1.5">
              Click to expand
            </div>
          </div>
          {/* Thumbnails */}
          <div className="hidden lg:flex flex-col gap-2 overflow-hidden">
            {property.images.slice(0, 4).map((img, i) => (
              <div
                key={i}
                onClick={() => setActiveImg(i)}
                className={`flex-1 overflow-hidden cursor-pointer relative transition-all duration-200 ${activeImg === i ? 'ring-2 ring-gold' : 'hover:ring-1 ring-gold/50'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
                {i === 3 && property.images.length > 4 && (
                  <div className="absolute inset-0 bg-obsidian/60 flex items-center justify-center text-cream text-sm font-mono">
                    +{property.images.length - 4}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* LEFT */}
          <div className="lg:col-span-2">
            {/* Title & Price */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-[10px] font-mono tracking-[0.15em] uppercase px-3 py-1 ${
                    property.status === 'For Rent' ? 'bg-blue-100 text-blue-700' : 'bg-gold/10 text-gold-dark'
                  }`}>{property.status}</span>
                  <span className="text-[10px] font-mono tracking-[0.15em] uppercase px-3 py-1 bg-gray-100 text-obsidian/60">{property.type}</span>
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-light text-obsidian tracking-tight mb-2">{property.title}</h1>
                <div className="flex items-center gap-2 text-obsidian/50">
                  <MapPin size={14} strokeWidth={1.5} className="text-gold" />
                  <span className="text-sm">{property.address}</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="font-display text-3xl md:text-4xl font-light text-obsidian">{formatPrice(property.price, property.status)}</div>
                <div className="text-obsidian/40 text-xs font-mono mt-1">
                  ${Math.round(property.price / property.area).toLocaleString()} / ft²
                </div>
              </div>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-4 gap-px bg-gray-100 mb-10 border border-gray-100">
              {[
                { icon: Bed, label: 'Bedrooms', value: property.beds },
                { icon: Bath, label: 'Bathrooms', value: property.baths },
                { icon: Maximize2, label: 'Area (ft²)', value: formatArea(property.area) },
                { icon: Car, label: 'Parking', value: property.parking },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-white p-5 flex flex-col items-center gap-2">
                  <Icon size={18} strokeWidth={1.5} className="text-gold" />
                  <span className="font-display text-2xl font-light text-obsidian">{value}</span>
                  <span className="text-[10px] font-mono tracking-wide text-obsidian/40 uppercase">{label}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="gold-line" />
                <span className="section-label">About This Property</span>
              </div>
              <p className="text-obsidian/65 leading-relaxed text-[15px]">{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="gold-line" />
                <span className="section-label">Amenities & Features</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2.5">
                    <CheckCircle2 size={14} strokeWidth={1.5} className="text-gold flex-shrink-0" />
                    <span className="text-sm text-obsidian/70">{a}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Property Info */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="gold-line" />
                <span className="section-label">Property Details</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: 'Year Built', value: property.yearBuilt },
                  { label: 'Property Type', value: property.type },
                  { label: 'Status', value: property.status },
                  { label: 'Bedrooms', value: property.beds },
                  { label: 'Bathrooms', value: property.baths },
                  { label: 'Parking', value: `${property.parking} space${property.parking !== 1 ? 's' : ''}` },
                ].map(({ label, value }) => (
                  <div key={label} className="border-b border-gray-100 pb-3">
                    <div className="text-[10px] font-mono tracking-[0.12em] text-gold/70 uppercase mb-1">{label}</div>
                    <div className="text-sm font-medium text-obsidian">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Agent Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Agent */}
              <div className="bg-white shadow-luxury p-6">
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                  <img
                    src={property.agent.photo}
                    alt={property.agent.name}
                    className="w-14 h-14 object-cover"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' }}
                  />
                  <div>
                    <div className="font-medium text-obsidian text-sm">{property.agent.name}</div>
                    <div className="text-xs text-gold font-mono tracking-wide mt-0.5">Listing Agent</div>
                    {property.agent.phone && (
                      <div className="flex items-center gap-1.5 mt-1.5 text-xs text-obsidian/50">
                        <Phone size={11} strokeWidth={1.5} />
                        {property.agent.phone}
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setContactOpen(!contactOpen)}
                  className="btn-primary w-full text-center mb-3"
                >
                  Contact Agent
                </button>

                {contactOpen && (
                  <div className="animate-fade-in opacity-0 space-y-3 mb-3" style={{animationFillMode:'forwards'}}>
                    <input className="input-field" placeholder="Your Name" />
                    <input className="input-field" placeholder="Your Email" type="email" />
                    <input className="input-field" placeholder="Your Phone" type="tel" />
                    <textarea className="input-field resize-none" rows={3} placeholder={`I'm interested in ${property.title}...`} />
                    <button className="btn-outline w-full text-center">Send Message</button>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => toggleFavorite(property.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 border text-xs font-mono tracking-wider uppercase transition-all ${
                      fav ? 'bg-gold border-gold text-obsidian' : 'border-gray-200 text-obsidian/60 hover:border-gold'
                    }`}
                  >
                    <Heart size={13} strokeWidth={1.5} className={fav ? 'fill-obsidian' : ''} />
                    {fav ? 'Saved' : 'Save'}
                  </button>
                  <button
                    onClick={handleShare}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-gray-200 text-obsidian/60 text-xs font-mono tracking-wider uppercase hover:border-gold transition-all"
                  >
                    <Share2 size={13} strokeWidth={1.5} />
                    {copied ? 'Copied!' : 'Share'}
                  </button>
                </div>
              </div>

              {/* Price note */}
              <div className="bg-gold/5 border border-gold/20 p-5">
                <div className="flex items-start gap-3">
                  <Calendar size={16} strokeWidth={1.5} className="text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-medium text-obsidian mb-1">Schedule a Viewing</div>
                    <p className="text-xs text-obsidian/50 leading-relaxed">Contact the agent above to arrange a private showing at your convenience.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {similar.length > 0 && (
          <div className="mt-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="gold-line" />
              <span className="section-label">Similar Properties</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similar.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-obsidian/95 flex items-center justify-center" onClick={() => setLightbox(false)}>
          <button className="absolute top-6 right-6 text-cream/60 hover:text-cream transition-colors">
            <X size={28} strokeWidth={1.5} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); prevImg() }} className="absolute left-6 top-1/2 -translate-y-1/2 text-cream/60 hover:text-cream transition-colors">
            <ChevronLeft size={40} strokeWidth={1} />
          </button>
          <img
            src={property.images[activeImg]}
            alt=""
            className="max-h-[85vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button onClick={(e) => { e.stopPropagation(); nextImg() }} className="absolute right-6 top-1/2 -translate-y-1/2 text-cream/60 hover:text-cream transition-colors">
            <ChevronRight size={40} strokeWidth={1} />
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {property.images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setActiveImg(i) }}
                className={`w-2 h-2 rounded-full transition-all ${i === activeImg ? 'bg-gold w-6' : 'bg-cream/30'}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
