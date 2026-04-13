import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, Eye, CheckCircle, AlertCircle, Image, MapPin, DollarSign, Home, Bed, Bath, Maximize2 } from 'lucide-react'
import { useProperties } from '../hooks/useProperties'
import { propertyTypes, statusTypes } from '../utils/helpers'

const AMENITY_OPTIONS = [
  'Pool', 'Gym', 'Rooftop', 'Parking', 'Garden', 'Concierge', 'Smart Home',
  'Wine Cellar', 'Home Theater', 'Fireplace', 'Ocean Views', 'Mountain Views',
  'Spa', 'Tennis Court', 'Sauna', 'EV Charging', 'Solar Panels', 'Security'
]

const emptyForm = {
  title: '', type: 'Apartment', status: 'For Sale', price: '',
  location: '', address: '', beds: '', baths: '', area: '', parking: '',
  description: '', imageUrl: '', yearBuilt: '', amenities: []
}

export default function AddPropertyPage() {
  const navigate = useNavigate()
  const { addProperty } = useProperties()
  const [form, setForm] = useState(emptyForm)
  const [imgPreview, setImgPreview] = useState('')
  const [imgError, setImgError] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }))
    if (errors[key]) setErrors((e) => { const n = {...e}; delete n[key]; return n })
  }

  const toggleAmenity = (a) => {
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter((x) => x !== a) : [...f.amenities, a]
    }))
  }

  const handleImageUrl = (url) => {
    set('imageUrl', url)
    setImgPreview(url)
    setImgError(false)
  }

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required'
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0) e.price = 'Enter a valid price'
    if (!form.location.trim()) e.location = 'Location is required'
    if (!form.beds || isNaN(form.beds)) e.beds = 'Required'
    if (!form.baths || isNaN(form.baths)) e.baths = 'Required'
    if (!form.area || isNaN(form.area)) e.area = 'Required'
    if (!form.description.trim()) e.description = 'Description is required'
    if (!form.imageUrl.trim()) e.imageUrl = 'At least one image URL is required'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    const imageUrls = form.imageUrl.split('\n').map((u) => u.trim()).filter(Boolean)
    const property = {
      ...form,
      price: Number(form.price),
      beds: Number(form.beds),
      baths: Number(form.baths),
      area: Number(form.area),
      parking: Number(form.parking) || 0,
      yearBuilt: Number(form.yearBuilt) || new Date().getFullYear(),
      images: imageUrls.length > 0 ? imageUrls : ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80'],
    }

    const newProp = addProperty(property)
    setSubmitted(true)
    setTimeout(() => navigate(`/property/${newProp.id}`), 2000)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center pt-20">
        <div className="text-center animate-scale-in">
          <div className="w-20 h-20 bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={36} strokeWidth={1.5} className="text-gold" />
          </div>
          <h2 className="font-display text-4xl font-light text-obsidian mb-3">Property Listed!</h2>
          <p className="text-obsidian/50 text-sm">Redirecting to your property page...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Header */}
      <div className="bg-obsidian py-14">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="gold-line" />
            <span className="section-label">List a Property</span>
          </div>
          <h1 className="display-heading text-4xl md:text-5xl text-cream">
            Add Your <em className="italic text-gold">Property</em>
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-14">
        <form onSubmit={handleSubmit} className="space-y-10">

          {/* Basic Info */}
          <div className="bg-white shadow-luxury p-8">
            <div className="flex items-center gap-3 mb-7">
              <Home size={18} strokeWidth={1.5} className="text-gold" />
              <h2 className="font-body font-medium text-obsidian">Basic Information</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">Property Title *</label>
                <input className={`input-field ${errors.title ? 'border-red-400' : ''}`} value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. The Meridian Penthouse" />
                {errors.title && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.title}</p>}
              </div>

              <div>
                <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">Property Type</label>
                <select className="input-field" value={form.type} onChange={(e) => set('type', e.target.value)}>
                  {propertyTypes.filter((t) => t !== 'All').map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">Listing Status</label>
                <select className="input-field" value={form.status} onChange={(e) => set('status', e.target.value)}>
                  {statusTypes.filter((s) => s !== 'All').map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Location & Price */}
          <div className="bg-white shadow-luxury p-8">
            <div className="flex items-center gap-3 mb-7">
              <MapPin size={18} strokeWidth={1.5} className="text-gold" />
              <h2 className="font-body font-medium text-obsidian">Location & Price</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">City, State *</label>
                <input className={`input-field ${errors.location ? 'border-red-400' : ''}`} value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="e.g. Manhattan, New York" />
                {errors.location && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.location}</p>}
              </div>
              <div>
                <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">Full Address</label>
                <input className="input-field" value={form.address} onChange={(e) => set('address', e.target.value)} placeholder="e.g. 432 Park Avenue, NY 10022" />
              </div>
              <div>
                <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">Price (USD) *</label>
                <div className="relative">
                  <DollarSign size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-obsidian/40" />
                  <input className={`input-field pl-8 ${errors.price ? 'border-red-400' : ''}`} type="number" value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="e.g. 2500000" />
                </div>
                {errors.price && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.price}</p>}
              </div>
              <div>
                <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">Year Built</label>
                <input className="input-field" type="number" value={form.yearBuilt} onChange={(e) => set('yearBuilt', e.target.value)} placeholder="e.g. 2022" />
              </div>
            </div>
          </div>

          {/* Property Details */}
          <div className="bg-white shadow-luxury p-8">
            <div className="flex items-center gap-3 mb-7">
              <Maximize2 size={18} strokeWidth={1.5} className="text-gold" />
              <h2 className="font-body font-medium text-obsidian">Property Details</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { key: 'beds', label: 'Bedrooms', icon: Bed, placeholder: '3' },
                { key: 'baths', label: 'Bathrooms', icon: Bath, placeholder: '2' },
                { key: 'area', label: 'Area (ft²)', icon: Maximize2, placeholder: '2000' },
                { key: 'parking', label: 'Parking', icon: Home, placeholder: '1' },
              ].map(({ key, label, icon: Icon, placeholder }) => (
                <div key={key}>
                  <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">{label}{key !== 'parking' ? ' *' : ''}</label>
                  <div className="relative">
                    <Icon size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-obsidian/30" />
                    <input
                      className={`input-field pl-8 ${errors[key] ? 'border-red-400' : ''}`}
                      type="number"
                      value={form[key]}
                      onChange={(e) => set(key, e.target.value)}
                      placeholder={placeholder}
                    />
                  </div>
                  {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Images */}
          <div className="bg-white shadow-luxury p-8">
            <div className="flex items-center gap-3 mb-7">
              <Image size={18} strokeWidth={1.5} className="text-gold" />
              <h2 className="font-body font-medium text-obsidian">Property Images</h2>
            </div>
            <div>
              <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-2">Image URL(s) * — one per line</label>
              <textarea
                className={`input-field resize-none ${errors.imageUrl ? 'border-red-400' : ''}`}
                rows={4}
                value={form.imageUrl}
                onChange={(e) => handleImageUrl(e.target.value)}
                placeholder={`https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80\nhttps://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80`}
              />
              {errors.imageUrl && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.imageUrl}</p>}
              <p className="text-obsidian/40 text-xs mt-2">Tip: Use Unsplash URLs ending with ?w=1200&q=80 for best quality.</p>
            </div>

            {/* Preview */}
            {imgPreview && !imgError && (
              <div className="mt-5">
                <div className="flex items-center gap-2 mb-3">
                  <Eye size={13} strokeWidth={1.5} className="text-gold" />
                  <span className="text-xs font-mono text-obsidian/50 tracking-wide uppercase">Image Preview</span>
                </div>
                <img
                  src={imgPreview.split('\n')[0].trim()}
                  alt="Preview"
                  className="w-full max-h-64 object-cover shadow-luxury"
                  onError={() => setImgError(true)}
                />
              </div>
            )}
            {imgError && (
              <div className="mt-3 flex items-center gap-2 text-red-400 text-xs">
                <AlertCircle size={13} />
                Image failed to load. Please check the URL.
              </div>
            )}
          </div>

          {/* Description */}
          <div className="bg-white shadow-luxury p-8">
            <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-3">Property Description *</label>
            <textarea
              className={`input-field resize-none ${errors.description ? 'border-red-400' : ''}`}
              rows={5}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="Describe the property — architecture, location highlights, special features..."
            />
            {errors.description && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.description}</p>}
          </div>

          {/* Amenities */}
          <div className="bg-white shadow-luxury p-8">
            <label className="block text-[10px] font-mono tracking-[0.15em] text-gold uppercase mb-5">Amenities & Features</label>
            <div className="flex flex-wrap gap-2">
              {AMENITY_OPTIONS.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => toggleAmenity(a)}
                  className={`px-4 py-2 text-xs border transition-all duration-200 ${
                    form.amenities.includes(a)
                      ? 'bg-obsidian text-cream border-obsidian'
                      : 'border-gray-200 text-obsidian/60 hover:border-gold'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button type="submit" className="btn-primary flex items-center gap-3 px-10">
              <Upload size={16} strokeWidth={1.5} />
              List Property
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
