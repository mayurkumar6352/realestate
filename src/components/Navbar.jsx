import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Heart, Menu, X, Home } from 'lucide-react'
import { useFavorites } from '../hooks/useFavorites'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { favorites } = useFavorites()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/listings', label: 'Listings' },
    { to: '/add', label: 'List Property' },
    { to: '/favorites', label: 'Favorites' },
  ]

  const isTransparent = isHome && !scrolled && !menuOpen

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isTransparent ? 'bg-transparent' : 'bg-cream/95 backdrop-blur-sm shadow-luxury border-b border-gray-100'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className={`w-8 h-8 flex items-center justify-center border transition-colors duration-300 ${
              isTransparent ? 'border-gold/60 text-gold' : 'border-gold text-gold'
            }`}>
              <Home size={16} strokeWidth={1.5} />
            </div>
            <span className={`font-display text-xl font-light tracking-[0.12em] transition-colors duration-300 ${
              isTransparent ? 'text-cream' : 'text-obsidian'
            }`}>
              ESTATE<span className="text-gold font-normal">PRIME</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-xs tracking-[0.15em] uppercase font-body font-medium transition-colors duration-200 ${
                  location.pathname === link.to
                    ? 'text-gold'
                    : isTransparent
                    ? 'text-cream/80 hover:text-cream'
                    : 'text-obsidian/70 hover:text-gold'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/favorites')}
              className={`relative flex items-center gap-1.5 transition-colors duration-200 ${
                isTransparent ? 'text-cream/80 hover:text-cream' : 'text-obsidian/70 hover:text-gold'
              }`}
            >
              <Heart size={18} strokeWidth={1.5} className={favorites.length > 0 ? 'fill-gold text-gold' : ''} />
              {favorites.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-gold text-obsidian text-[9px] font-mono font-medium rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className={`md:hidden transition-colors duration-200 ${
                isTransparent ? 'text-cream' : 'text-obsidian'
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-gray-100">
          <div className="px-6 py-6 flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm tracking-[0.12em] uppercase font-body font-medium transition-colors ${
                  location.pathname === link.to ? 'text-gold' : 'text-obsidian/70'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
