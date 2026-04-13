import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X, ChevronDown, LayoutGrid, LayoutList } from 'lucide-react'
import PropertyCard from '../components/PropertyCard'
import SearchBar from '../components/SearchBar'
import { useProperties } from '../hooks/useProperties'
import { propertyTypes, statusTypes, sortOptions } from '../utils/helpers'

export default function ListingsPage() {
  const [searchParams] = useSearchParams()
  const { allProperties } = useProperties()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [gridCols, setGridCols] = useState(3)

  const [filters, setFilters] = useState({
    q: searchParams.get('q') || '',
    type: 'All',
    status: 'All',
    minBeds: '',
    minBaths: '',
    minPrice: '',
    maxPrice: '',
    sort: 'featured',
  })

  useEffect(() => {
    const q = searchParams.get('q') || ''
    setFilters((f) => ({ ...f, q }))
  }, [searchParams])

  const filtered = useMemo(() => {
    let list = [...allProperties]

    if (filters.q) {
      const q = filters.q.toLowerCase()
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q)
      )
    }
    if (filters.type !== 'All') list = list.filter((p) => p.type === filters.type)
    if (filters.status !== 'All') list = list.filter((p) => p.status === filters.status)
    if (filters.minBeds) list = list.filter((p) => p.beds >= Number(filters.minBeds))
    if (filters.minBaths) list = list.filter((p) => p.baths >= Number(filters.minBaths))
    if (filters.minPrice) list = list.filter((p) => p.price >= Number(filters.minPrice))
    if (filters.maxPrice) list = list.filter((p) => p.price <= Number(filters.maxPrice))

    switch (filters.sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break
      case 'price-desc': list.sort((a, b) => b.price - a.price); break
      case 'area-desc': list.sort((a, b) => b.area - a.area); break
      case 'newest': list.sort((a, b) => b.yearBuilt - a.yearBuilt); break
      default: list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }
    return list
  }, [allProperties, filters])

  const setFilter = (key, val) => setFilters((f) => ({ ...f, [key]: val }))

  const clearFilters = () =>
    setFilters({ q: '', type: 'All', status: 'All', minBeds: '', minBaths: '', minPrice: '', maxPrice: '', sort: 'featured' })

  const hasActiveFilters = filters.type !== 'All' || filters.status !== 'All' || filters.minBeds || filters.minBaths || filters.minPrice || filters.maxPrice || filters.q

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Header */}
      <div className="bg-obsidian py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="gold-line" />
            <span className="section-label">All Properties</span>
          </div>
          <h1 className="display-heading text-4xl md:text-5xl text-cream mb-8">
            Find Your<br /><em className="italic text-gold">Dream Home</em>
          </h1>
          <SearchBar dark className="max-w-2xl" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono tracking-wider uppercase border transition-all ${
                filtersOpen ? 'bg-obsidian text-cream border-obsidian' : 'border-gray-200 text-obsidian hover:border-gold'
              }`}
            >
              <SlidersHorizontal size={13} strokeWidth={1.5} />
              Filters
              {hasActiveFilters && <span className="w-2 h-2 rounded-full bg-gold" />}
            </button>
            {hasActiveFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1.5 text-xs text-obsidian/50 hover:text-gold transition-colors">
                <X size={12} />
                Clear all
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-obsidian/50 font-mono">{filtered.length} properties</span>

            {/* Sort */}
            <div className="relative">
              <select
                value={filters.sort}
                onChange={(e) => setFilter('sort', e.target.value)}
                className="appearance-none bg-white border border-gray-200 pl-3 pr-8 py-2.5 text-xs font-mono tracking-wide focus:outline-none focus:border-gold cursor-pointer"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-obsidian/40 pointer-events-none" />
            </div>

            {/* Grid toggle */}
            <div className="hidden md:flex border border-gray-200 overflow-hidden">
              {[3, 2].map((cols) => (
                <button
                  key={cols}
                  onClick={() => setGridCols(cols)}
                  className={`px-3 py-2.5 transition-colors ${gridCols === cols ? 'bg-obsidian text-cream' : 'text-obsidian/40 hover:text-obsidian'}`}
                >
                  {cols === 3 ? <LayoutGrid size={14} /> : <LayoutList size={14} />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {filtersOpen && (
          <div className="bg-white border border-gray-100 shadow-luxury p-6 mb-8 animate-fade-in opacity-0" style={{animationFillMode:'forwards'}}>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {/* Type */}
              <div className="col-span-2">
                <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">Property Type</label>
                <div className="flex flex-wrap gap-1.5">
                  {propertyTypes.map((t) => (
                    <button
                      key={t}
                      onClick={() => setFilter('type', t)}
                      className={`px-3 py-1.5 text-xs border transition-all ${
                        filters.type === t ? 'bg-obsidian text-cream border-obsidian' : 'border-gray-200 text-obsidian/60 hover:border-gold'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">Status</label>
                <div className="flex flex-col gap-1.5">
                  {statusTypes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setFilter('status', s)}
                      className={`px-3 py-1.5 text-xs border text-left transition-all ${
                        filters.status === s ? 'bg-obsidian text-cream border-obsidian' : 'border-gray-200 text-obsidian/60 hover:border-gold'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Beds */}
              <div>
                <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">Min Beds</label>
                <select
                  value={filters.minBeds}
                  onChange={(e) => setFilter('minBeds', e.target.value)}
                  className="w-full border border-gray-200 px-3 py-2 text-xs font-body focus:outline-none focus:border-gold"
                >
                  <option value="">Any</option>
                  {[1,2,3,4,5,6].map((n) => <option key={n} value={n}>{n}+</option>)}
                </select>
              </div>

              {/* Baths */}
              <div>
                <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">Min Baths</label>
                <select
                  value={filters.minBaths}
                  onChange={(e) => setFilter('minBaths', e.target.value)}
                  className="w-full border border-gray-200 px-3 py-2 text-xs font-body focus:outline-none focus:border-gold"
                >
                  <option value="">Any</option>
                  {[1,2,3,4,5].map((n) => <option key={n} value={n}>{n}+</option>)}
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">Price Range</label>
                <input
                  type="number"
                  placeholder="Min $"
                  value={filters.minPrice}
                  onChange={(e) => setFilter('minPrice', e.target.value)}
                  className="w-full border border-gray-200 px-3 py-2 text-xs font-body focus:outline-none focus:border-gold mb-1.5"
                />
                <input
                  type="number"
                  placeholder="Max $"
                  value={filters.maxPrice}
                  onChange={(e) => setFilter('maxPrice', e.target.value)}
                  className="w-full border border-gray-200 px-3 py-2 text-xs font-body focus:outline-none focus:border-gold"
                />
              </div>
            </div>
          </div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-obsidian/20 font-display text-6xl mb-4">∅</div>
            <p className="text-obsidian/50 text-sm mb-6">No properties match your search.</p>
            <button onClick={clearFilters} className="btn-outline">Clear Filters</button>
          </div>
        ) : (
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 ${gridCols === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
            {filtered.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
