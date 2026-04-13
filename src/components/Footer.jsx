import { Link } from 'react-router-dom'
import { Home, Instagram, Twitter, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-obsidian text-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 border border-gold/40 flex items-center justify-center text-gold">
                <Home size={16} strokeWidth={1.5} />
              </div>
              <span className="font-display text-lg font-light tracking-[0.12em]">
                ESTATE<span className="text-gold">PRIME</span>
              </span>
            </div>
            <p className="text-cream/40 text-sm leading-relaxed font-body">
              Curating extraordinary properties for discerning buyers since 2010.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-mono tracking-[0.2em] text-gold uppercase mb-5">Discover</h4>
            <ul className="space-y-3">
              {['All Listings', 'For Sale', 'For Rent', 'New Developments'].map((item) => (
                <li key={item}>
                  <Link to="/listings" className="text-cream/50 text-sm hover:text-cream transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono tracking-[0.2em] text-gold uppercase mb-5">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Our Agents', 'Careers', 'Press'].map((item) => (
                <li key={item}>
                  <span className="text-cream/50 text-sm cursor-pointer hover:text-cream transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono tracking-[0.2em] text-gold uppercase mb-5">Connect</h4>
            <div className="flex gap-4 mb-5">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <button key={i} className="w-9 h-9 border border-cream/20 flex items-center justify-center text-cream/50 hover:text-gold hover:border-gold transition-all duration-200">
                  <Icon size={15} strokeWidth={1.5} />
                </button>
              ))}
            </div>
            <p className="text-cream/30 text-xs">hello@estateprime.com</p>
            <p className="text-cream/30 text-xs mt-1">+1 (800) 555-0100</p>
          </div>
        </div>

        <div className="h-px bg-cream/10 mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/30 text-xs font-mono">© 2025 EstatePrime. All rights reserved.</p>
          <p className="text-cream/20 text-xs">Privacy Policy · Terms of Service</p>
        </div>
      </div>
    </footer>
  )
}
