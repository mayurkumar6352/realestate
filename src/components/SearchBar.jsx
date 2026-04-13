import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'

export default function SearchBar({ className = '', dark = false }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate(`/listings?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <form onSubmit={handleSubmit} className={`flex ${className}`}>
      <div className={`flex flex-1 items-center gap-3 px-5 py-4 ${
        dark ? 'bg-white/10 backdrop-blur-md border border-white/20' : 'bg-white border border-gray-200 shadow-luxury'
      }`}>
        <Search size={18} strokeWidth={1.5} className={dark ? 'text-white/60' : 'text-obsidian/40'} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by city, neighborhood, or address..."
          className={`flex-1 bg-transparent text-sm font-body outline-none placeholder:text-opacity-50 ${
            dark ? 'text-white placeholder:text-white/40' : 'text-obsidian placeholder:text-obsidian/40'
          }`}
        />
      </div>
      <button
        type="submit"
        className="bg-gold text-obsidian px-6 font-body text-xs font-medium tracking-[0.15em] uppercase hover:bg-gold-dark transition-colors duration-200 flex items-center gap-2 whitespace-nowrap"
      >
        <Search size={14} strokeWidth={2} />
        <span className="hidden sm:inline">Search</span>
      </button>
    </form>
  )
}
