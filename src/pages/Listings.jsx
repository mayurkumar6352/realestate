import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X, ChevronDown, Search } from 'lucide-react'
import PropertyCard from '../components/PropertyCard'
import { useProperties } from '../hooks/useProperties'
import { propertyTypes, statusTypes, sortOptions } from '../utils/helpers'

export default function Listings() {
  const { allProperties } = useProperties()
  const [searchParams, setSearchParams] = useSearchParams()

  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [type, setType] = useState('All')
  const [status, setStatus] = useState('All')
  const [sort, setSort] = useState('featured')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [minBeds, setMinBeds] = useState('Any')
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    const q = searchParams.get('q')
    if (q) setQuery(q)
  }, [searchParams])

  const filtered = useMemo(() => {
    let list = [...allProperties]
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter((p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
      )
    }
    if (type !== 'All') list = list.filter((p) => p.type === type)
    if (status !== 'All') list = list.filter((p) => p.status === status)
    if (minPrice) list = list.filter((p) => p.price >= Number(minPrice))
    if (maxPrice) list = list.filter((p) => p.price <= Number(maxPrice))
    if (minBeds !== 'Any') list = list.filter((p) => p.beds >= Number(minBeds))

    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break
      case 'price-desc': list.sort((a, b) => b.price - a.price); break
      case 'area-desc': list.sort((a, b) => b.area - a.area); break
      case 'newest': list.sort((a, b) => b.yearBuilt - a.yearBuilt); break
      default: list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break
    }
    return list
  }, [allProperties, query, type, status, sort, minPrice, maxPrice, minBeds])

  const clearFilters = () => {
    setQuery(''); setType('All'); setStatus('All')
    setSort('featured'); setMinPrice(''); setMaxPrice(''); setMinBeds('Any')
    setSearchParams({})
  }

  const hasFilters = query || type !== 'All' || status !== 'All' || minPrice || maxPrice || minBeds !== 'Any'

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Header */}
      <div className="bg-obsidian py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="gold-line" />
            <span className="section-label text-gold">Properties</span>
          </div>
          <h1 className="display-heading text-4xl md:text-5xl text-cream mb-2">
            All <span className="italic text-gold">Listings</span>
          </h1>
          <p className="text-cream/40 text-sm font-body">{allProperties.length} properties available</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {/* Search + Filter Bar */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          {/* Search */}
          <div className="flex flex-1 items-center gap-3 bg-white border border-gray-200 px-4 py-3 shadow-luxury">
            <Search size={16} strokeWidth={1.5} className="text-obsidian/40 flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city, neighborhood..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-obsidian/30 font-body"
            />
            {query && <button onClick={() => setQuery('')}><X size={14} className="text-obsidian/40 hover:text-obsidian" /></button>}
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none bg-white border border-gray-200 px-4 pr-9 py-3 text-sm font-body text-obsidian shadow-luxury cursor-pointer outline-none focus:border-gold"
            >
              {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-obsidian/40 pointer-events-none" />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={`flex items-center gap-2 px-5 py-3 border text-sm font-body font-medium tracking-wider transition-all ${
              filtersOpen ? 'bg-obsidian text-cream border-obsidian' : 'bg-white border-gray-200 text-obsidian hover:border-gold shadow-luxury'
            }`}
          >
            <SlidersHorizontal size={15} strokeWidth={1.5} />
            Filters {hasFilters && <span className="w-1.5 h-1.5 bg-gold rounded-full" />}
          </button>
        </div>

        {/* Filter Panel */}
        {filtersOpen && (
          <div className="bg-white border border-gray-100 shadow-luxury p-6 mb-6 animate-fade-up opacity-0" style={{ animationFillMode: 'forwards' }}>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {/* Type */}
              <div>
                <label className="block text-xs font-mono text-obsidian/50 tracking-widest mb-2">Type</label>
                <select value={type} onChange={(e) => setType(e.target.value)} className="w-full input-field text-sm">
                  {propertyTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              {/* Status */}
              <div>
                <label className="block text-xs font-mono text-obsidian/50 tracking-widest mb-2">Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full input-field text-sm">
                  {statusTypes.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              {/* Min Price */}
              <div>
                <label className="block text-xs font-mono text-obsidian/50 tracking-widest mb-2">Min Price</label>
                <input type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="$0" className="input-field text-sm" />
              </div>
              {/* Max Price */}
              <div>
                <label className="block text-xs font-mono text-obsidian/50 tracking-widest mb-2">Max Price</label>
                <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Any" className="input-field text-sm" />
              </div>
              {/* Min Beds */}
              <div>
                <label className="block text-xs font-mono text-obsidian/50 tracking-widest mb-2">Min Beds</label>
                <select value={minBeds} onChange={(e) => setMinBeds(e.target.value)} className="w-full input-field text-sm">
                  {['Any', '1', '2', '3', '4', '5'].map((b) => <option key={b}>{b}</option>)}
                </select>
              </div>
            </div>
            {hasFilters && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <button onClick={clearFilters} className="flex items-center gap-2 text-xs font-mono text-obsidian/50 hover:text-gold tracking-wider transition-colors">
                  <X size={12} /> Clear all filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* Active filter chips */}
        {hasFilters && (
          <div className="flex flex-wrap gap-2 mb-6">
            {query && <Chip label={`"${query}"`} onRemove={() => setQuery('')} />}
            {type !== 'All' && <Chip label={type} onRemove={() => setType('All')} />}
            {status !== 'All' && <Chip label={status} onRemove={() => setStatus('All')} />}
            {minBeds !== 'Any' && <Chip label={`${minBeds}+ beds`} onRemove={() => setMinBeds('Any')} />}
          </div>
        )}

        {/* Results count */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm font-mono text-obsidian/40 tracking-wider">
            {filtered.length} {filtered.length === 1 ? 'property' : 'properties'} found
          </p>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="w-16 h-16 border border-gray-200 flex items-center justify-center mx-auto mb-5">
              <Search size={24} strokeWidth={1} className="text-obsidian/20" />
            </div>
            <h3 className="font-display text-2xl text-obsidian/50 font-light mb-2">No properties found</h3>
            <p className="text-sm text-obsidian/30 mb-6">Try adjusting your search or filters</p>
            <button onClick={clearFilters} className="btn-outline text-sm">Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  )
}

function Chip({ label, onRemove }) {
  return (
    <span className="flex items-center gap-1.5 bg-obsidian text-cream text-xs font-mono px-3 py-1.5 tracking-wider">
      {label}
      <button onClick={onRemove}><X size={11} className="text-cream/60 hover:text-cream" /></button>
    </span>
  )
}
