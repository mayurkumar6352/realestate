import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, MapPin, TrendingUp, Shield, Award } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import PropertyCard from '../components/PropertyCard'
import { useProperties } from '../hooks/useProperties'

const HERO_IMAGE = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=85'

const stats = [
  { value: '2,400+', label: 'Properties Listed' },
  { value: '$4.2B', label: 'Total Sales Volume' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '15', label: 'Years Experience' },
]

const features = [
  { icon: TrendingUp, title: 'Market Intelligence', desc: 'Real-time data and expert analysis to guide every decision.' },
  { icon: Shield, title: 'Trusted & Secure', desc: 'Verified listings and secure transactions, always.' },
  { icon: Award, title: 'Award-Winning Service', desc: 'Recognized as the top luxury brokerage for 5 years running.' },
]

export default function HomePage() {
  const { allProperties } = useProperties()
  const featured = allProperties.filter((p) => p.featured).slice(0, 4)
  const [heroLoaded, setHeroLoaded] = useState(false)

  useEffect(() => {
    const img = new Image()
    img.src = HERO_IMAGE
    img.onload = () => setHeroLoaded(true)
  }, [])

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="relative h-screen min-h-[680px] flex items-center justify-center overflow-hidden">
        <div
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${heroLoaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-obsidian/55" />
        {/* Grain overlay */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{backgroundImage:"url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")"}} />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-3 mb-8 animate-fade-in opacity-0" style={{animationDelay:'200ms',animationFillMode:'forwards'}}>
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-xs font-mono tracking-[0.25em] uppercase">Extraordinary Properties</span>
            <div className="h-px w-8 bg-gold" />
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-cream leading-[0.95] tracking-tight mb-8 animate-fade-up opacity-0" style={{animationDelay:'350ms',animationFillMode:'forwards'}}>
            Find Your<br />
            <em className="italic text-gold">Perfect</em> Home
          </h1>

          <p className="text-cream/60 text-lg md:text-xl font-body font-light max-w-xl mx-auto mb-12 leading-relaxed animate-fade-up opacity-0" style={{animationDelay:'500ms',animationFillMode:'forwards'}}>
            Discover curated luxury properties in the world's most coveted locations.
          </p>

          <div className="animate-fade-up opacity-0" style={{animationDelay:'650ms',animationFillMode:'forwards'}}>
            <SearchBar dark className="max-w-2xl mx-auto mb-6" />
            <div className="flex items-center justify-center gap-6 flex-wrap">
              {['New York', 'Malibu', 'Miami', 'Aspen', 'Chicago'].map((city) => (
                <Link
                  key={city}
                  to={`/listings?q=${city}`}
                  className="flex items-center gap-1.5 text-cream/50 text-xs tracking-wide hover:text-gold transition-colors duration-200"
                >
                  <MapPin size={11} strokeWidth={1.5} />
                  {city}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in opacity-0" style={{animationDelay:'1000ms',animationFillMode:'forwards'}}>
          <span className="text-cream/30 text-[10px] tracking-[0.2em] uppercase font-mono">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-cream/30 to-transparent" />
        </div>
      </section>

      {/* STATS */}
      <section className="bg-obsidian py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-light text-gold mb-1">{value}</div>
                <div className="text-cream/40 text-xs font-mono tracking-[0.15em] uppercase">{label}</div>
              </div>
            ))}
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
                Exceptional<br /><em className="italic text-gold">Residences</em>
              </h2>
            </div>
            <Link
              to="/listings"
              className="mt-6 md:mt-0 inline-flex items-center gap-2 text-sm font-body text-obsidian/60 hover:text-gold transition-colors group"
            >
              View All Properties
              <ArrowRight size={16} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-mist">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="gold-line" />
                <span className="section-label">Why EstatePrime</span>
              </div>
              <h2 className="display-heading text-4xl md:text-5xl text-obsidian mb-6">
                A Different Kind<br />of <em className="italic text-gold">Experience</em>
              </h2>
              <p className="text-obsidian/55 text-base leading-relaxed mb-10 max-w-md">
                We don't just list properties — we curate life-defining opportunities. Every home in our portfolio is hand-selected for architectural merit, location, and investment value.
              </p>
              <div className="space-y-8">
                {features.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-5">
                    <div className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold flex-shrink-0">
                      <Icon size={18} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-body font-medium text-obsidian mb-1">{title}</h3>
                      <p className="text-obsidian/50 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900&q=80"
                alt="Luxury property"
                className="w-full aspect-[3/4] object-cover shadow-luxury-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-obsidian text-cream p-6 w-52 shadow-luxury">
                <div className="font-display text-3xl font-light text-gold mb-1">15+</div>
                <div className="text-xs font-mono tracking-[0.15em] text-cream/50 uppercase">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1400&q=80')" }}
        />
        <div className="absolute inset-0 bg-obsidian/75" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <span className="section-label text-gold mb-4 block">Ready to Begin?</span>
          <h2 className="display-heading text-4xl md:text-6xl text-cream mb-6">
            List Your Property<br />With <em className="italic text-gold">EstatePrime</em>
          </h2>
          <p className="text-cream/50 mb-10 text-lg leading-relaxed">
            Join thousands of property owners who trust us to represent their most valuable asset.
          </p>
          <Link to="/add" className="btn-primary">
            List Your Property
          </Link>
        </div>
      </section>
    </div>
  )
}
