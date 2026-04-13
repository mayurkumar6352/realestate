import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, MapPin, TrendingUp, Shield, Award } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import PropertyCard from '../components/PropertyCard'
import { useProperties } from '../hooks/useProperties'

const HERO_IMAGE = 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1800&q=85'

const stats = [
  { value: '2,400+', label: 'Properties Sold' },
  { value: '$4.2B', label: 'Total Value' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '15+', label: 'Years Experience' },
]

const features = [
  { icon: TrendingUp, title: 'Market Intelligence', desc: 'Real-time data and expert analysis to inform every decision.' },
  { icon: Shield, title: 'Verified Listings', desc: 'Every property is personally vetted by our experienced team.' },
  { icon: Award, title: 'Award-Winning Service', desc: 'Recognized nationally for exceptional client experiences.' },
]

export default function Home() {
  const { allProperties } = useProperties()
  const featured = allProperties.filter((p) => p.featured).slice(0, 4)
  const [heroLoaded, setHeroLoaded] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="relative h-screen min-h-[680px] flex items-center overflow-hidden">
        {/* BG Image */}
        <img
          src={HERO_IMAGE}
          alt="Luxury property"
          onLoad={() => setHeroLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${heroLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/50 to-obsidian/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 w-full">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6 animate-fade-up opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
              <div className="gold-line" />
              <span className="section-label text-gold">Extraordinary Properties</span>
            </div>

            <h1 className="display-heading text-5xl md:text-6xl lg:text-7xl text-cream mb-6 animate-fade-up opacity-0" style={{ animationDelay: '350ms', animationFillMode: 'forwards' }}>
              Find Your<br />
              <span className="text-gold italic font-light">Perfect</span> Home
            </h1>

            <p className="text-cream/60 text-base md:text-lg font-body font-light leading-relaxed mb-10 max-w-lg animate-fade-up opacity-0" style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}>
              Curated luxury real estate across the world's most coveted destinations. Where exceptional living begins.
            </p>

            {/* Search */}
            <div className="animate-fade-up opacity-0" style={{ animationDelay: '650ms', animationFillMode: 'forwards' }}>
              <SearchBar dark className="max-w-xl" />
            </div>

            {/* Quick filters */}
            <div className="flex flex-wrap gap-3 mt-5 animate-fade-up opacity-0" style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}>
              {['Manhattan', 'Malibu', 'Miami', 'Aspen'].map((loc) => (
                <button
                  key={loc}
                  onClick={() => navigate(`/listings?q=${loc}`)}
                  className="flex items-center gap-1.5 text-cream/60 text-xs font-mono tracking-wider hover:text-gold transition-colors group"
                >
                  <MapPin size={11} strokeWidth={1.5} className="group-hover:text-gold" />
                  {loc}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 bg-cream/95 backdrop-blur-sm divide-x divide-gray-200">
              {stats.map((stat, i) => (
                <div key={i} className="px-6 py-5 text-center">
                  <div className="font-display text-2xl text-obsidian font-light">{stat.value}</div>
                  <div className="text-xs font-mono text-obsidian/40 tracking-widest mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="gold-line" />
                <span className="section-label">Featured Properties</span>
              </div>
              <h2 className="display-heading text-4xl md:text-5xl text-obsidian">
                Exceptional<br /><span className="italic text-gold">Residences</span>
              </h2>
            </div>
            <Link
              to="/listings"
              className="hidden md:flex items-center gap-2 text-sm font-mono text-obsidian/60 hover:text-gold tracking-wider transition-colors group mt-4 md:mt-0"
            >
              View All Listings
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>

          <div className="text-center mt-10 md:hidden">
            <Link to="/listings" className="btn-outline inline-flex items-center gap-2">
              View All Listings <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* EDITORIAL BANNER */}
      <section className="relative py-32 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?w=1600&q=80"
          alt="Luxury interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-obsidian/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="gold-line" />
            <span className="section-label text-gold">List Your Property</span>
            <div className="gold-line" />
          </div>
          <h2 className="display-heading text-4xl md:text-5xl text-cream mb-6 max-w-2xl mx-auto">
            Reach the World's Most
            <span className="italic text-gold"> Discerning </span>Buyers
          </h2>
          <p className="text-cream/50 text-base mb-10 max-w-lg mx-auto font-body font-light">
            Partner with EstatePrime to showcase your property to a global audience of qualified buyers.
          </p>
          <Link to="/add" className="btn-primary inline-flex items-center gap-2">
            List Your Property <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24 bg-mist">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="section-label">Why EstatePrime</span>
              <div className="gold-line" />
            </div>
            <h2 className="display-heading text-4xl text-obsidian">
              The <span className="italic text-gold">Standard</span> of Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-cream p-8 shadow-luxury group hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-obsidian transition-all duration-300">
                  <f.icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-body font-semibold text-obsidian text-lg mb-3">{f.title}</h3>
                <p className="text-obsidian/50 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT LISTINGS MARQUEE */}
      <section className="py-6 bg-obsidian overflow-hidden">
        <div className="flex gap-8 whitespace-nowrap" style={{ animation: 'marquee 30s linear infinite' }}>
          {[...allProperties, ...allProperties].map((p, i) => (
            <span key={i} className="text-cream/20 text-xs font-mono tracking-widest uppercase flex-shrink-0">
              {p.location} · {p.type}
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </section>
    </div>
  )
}
