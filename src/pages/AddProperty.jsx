import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, X, Image, ArrowRight, CheckCircle } from 'lucide-react'
import { useProperties } from '../hooks/useProperties'
import { propertyTypes } from '../utils/helpers'

const initialForm = {
  title: '', type: 'Apartment', status: 'For Sale',
  price: '', beds: '', baths: '', area: '',
  location: '', address: '', description: '',
  yearBuilt: new Date().getFullYear(), parking: 0,
  amenities: '',
}

export default function AddProperty() {
  const [form, setForm] = useState(initialForm)
  const [images, setImages] = useState([''])
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const { addProperty } = useProperties()
  const navigate = useNavigate()

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }))

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required'
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0) e.price = 'Valid price required'
    if (!form.beds || isNaN(form.beds)) e.beds = 'Required'
    if (!form.baths || isNaN(form.baths)) e.baths = 'Required'
    if (!form.area || isNaN(form.area)) e.area = 'Required'
    if (!form.location.trim()) e.location = 'Location is required'
    if (!form.description.trim()) e.description = 'Description is required'
    const validImgs = images.filter((i) => i.trim())
    if (validImgs.length === 0) e.images = 'At least one image URL is required'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return

    const property = {
      ...form,
      price: Number(form.price),
      beds: Number(form.beds),
      baths: Number(form.baths),
      area: Number(form.area),
      yearBuilt: Number(form.yearBuilt),
      parking: Number(form.parking),
      images: images.filter((i) => i.trim()),
      amenities: form.amenities.split(',').map((a) => a.trim()).filter(Boolean),
    }
    const newProp = addProperty(property)
    setSubmitted(true)
    setTimeout(() => navigate(`/property/${newProp.id}`), 1800)
  }

  const validImages = images.filter((i) => i.trim())

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center animate-scale-in opacity-0" style={{ animationFillMode: 'forwards' }}>
          <div className="w-20 h-20 bg-gold/10 border border-gold flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} strokeWidth={1.5} className="text-gold" />
          </div>
          <h2 className="font-display text-3xl text-obsidian font-light mb-2">Property Listed!</h2>
          <p className="text-sm text-obsidian/50">Redirecting to your listing...</p>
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
            <span className="section-label text-gold">New Listing</span>
          </div>
          <h1 className="display-heading text-4xl md:text-5xl text-cream">
            List Your <span className="italic text-gold">Property</span>
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* FORM */}
          <div className="lg:col-span-2 space-y-8">
            {/* Basic Info */}
            <Section title="Basic Information">
              <div className="space-y-4">
                <Field label="Property Title" error={errors.title}>
                  <input value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. The Grand Penthouse" className="input-field" />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Property Type">
                    <select value={form.type} onChange={(e) => set('type', e.target.value)} className="input-field">
                      {propertyTypes.filter((t) => t !== 'All').map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                  <Field label="Status">
                    <select value={form.status} onChange={(e) => set('status', e.target.value)} className="input-field">
                      <option>For Sale</option>
                      <option>For Rent</option>
                    </select>
                  </Field>
                </div>
                <Field label="Price (USD)" error={errors.price}>
                  <input type="number" value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="e.g. 2500000" className="input-field" />
                </Field>
              </div>
            </Section>

            {/* Details */}
            <Section title="Property Details">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Field label="Bedrooms" error={errors.beds}>
                  <input type="number" min="0" value={form.beds} onChange={(e) => set('beds', e.target.value)} placeholder="0" className="input-field" />
                </Field>
                <Field label="Bathrooms" error={errors.baths}>
                  <input type="number" min="0" value={form.baths} onChange={(e) => set('baths', e.target.value)} placeholder="0" className="input-field" />
                </Field>
                <Field label="Area (ft²)" error={errors.area}>
                  <input type="number" min="0" value={form.area} onChange={(e) => set('area', e.target.value)} placeholder="0" className="input-field" />
                </Field>
                <Field label="Parking">
                  <input type="number" min="0" value={form.parking} onChange={(e) => set('parking', e.target.value)} placeholder="0" className="input-field" />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <Field label="Year Built">
                  <input type="number" value={form.yearBuilt} onChange={(e) => set('yearBuilt', e.target.value)} className="input-field" />
                </Field>
              </div>
            </Section>

            {/* Location */}
            <Section title="Location">
              <div className="space-y-4">
                <Field label="City, State" error={errors.location}>
                  <input value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="e.g. Manhattan, New York" className="input-field" />
                </Field>
                <Field label="Full Address">
                  <input value={form.address} onChange={(e) => set('address', e.target.value)} placeholder="e.g. 432 Park Avenue, New York, NY 10022" className="input-field" />
                </Field>
              </div>
            </Section>

            {/* Description */}
            <Section title="Description">
              <Field label="Property Description" error={errors.description}>
                <textarea
                  value={form.description}
                  onChange={(e) => set('description', e.target.value)}
                  rows={5}
                  placeholder="Describe this property in detail..."
                  className="input-field resize-none"
                />
              </Field>
              <div className="mt-4">
                <Field label="Amenities (comma-separated)">
                  <input
                    value={form.amenities}
                    onChange={(e) => set('amenities', e.target.value)}
                    placeholder="Pool, Gym, Concierge, Rooftop Terrace..."
                    className="input-field"
                  />
                </Field>
              </div>
            </Section>

            {/* Images */}
            <Section title="Property Images">
              {errors.images && <p className="text-red-500 text-xs mb-3">{errors.images}</p>}
              <p className="text-xs text-obsidian/40 mb-4">Paste high-quality image URLs (Unsplash, Pexels, etc.)</p>
              <div className="space-y-3">
                {images.map((url, i) => (
                  <div key={i} className="flex gap-2 items-start">
                    <div className="flex-1">
                      <div className="flex gap-2">
                        <input
                          type="url"
                          value={url}
                          onChange={(e) => {
                            const next = [...images]
                            next[i] = e.target.value
                            setImages(next)
                          }}
                          placeholder="https://images.unsplash.com/photo-..."
                          className="input-field text-sm"
                        />
                        {images.length > 1 && (
                          <button
                            onClick={() => setImages(images.filter((_, j) => j !== i))}
                            className="flex-shrink-0 w-10 h-[46px] border border-gray-200 flex items-center justify-center text-obsidian/40 hover:text-red-400 hover:border-red-300 transition-colors"
                          >
                            <X size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => setImages([...images, ''])}
                  className="flex items-center gap-2 text-xs font-mono text-gold hover:text-gold-dark tracking-wider transition-colors"
                >
                  <Plus size={13} /> Add Another Image
                </button>
              </div>
            </Section>

            {/* Submit */}
            <button onClick={handleSubmit} className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base">
              List Property <ArrowRight size={16} />
            </button>
          </div>

          {/* PREVIEW */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              <div className="text-xs font-mono tracking-[0.2em] text-obsidian/40 uppercase mb-4">Preview</div>
              <div className="bg-white shadow-luxury border border-gray-100">
                {/* Image Preview */}
                <div className="aspect-[4/3] bg-mist overflow-hidden relative">
                  {validImages.length > 0 ? (
                    <img
                      src={validImages[0]}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.style.display = 'none' }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-obsidian/20">
                      <Image size={32} strokeWidth={1} />
                      <span className="text-xs mt-2 font-mono">Add image URL</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="font-display text-xl text-obsidian font-light mb-1">
                    {form.price ? `$${Number(form.price).toLocaleString()}` : '$0'}
                  </div>
                  <div className="font-body font-medium text-obsidian text-sm mb-1 line-clamp-1">
                    {form.title || 'Property Title'}
                  </div>
                  <div className="text-xs text-obsidian/40">{form.location || 'Location'}</div>
                  {(form.beds || form.baths || form.area) && (
                    <div className="flex gap-4 mt-3 pt-3 border-t border-gray-100 text-xs text-obsidian/50">
                      {form.beds && <span>{form.beds} Beds</span>}
                      {form.baths && <span>{form.baths} Baths</span>}
                      {form.area && <span>{Number(form.area).toLocaleString()} ft²</span>}
                    </div>
                  )}
                </div>
              </div>

              {/* Image thumbnails */}
              {validImages.length > 1 && (
                <div className="flex gap-1.5 mt-2 overflow-x-auto">
                  {validImages.slice(1).map((img, i) => (
                    <img key={i} src={img} alt="" className="w-14 h-10 object-cover flex-shrink-0 opacity-70"
                      onError={(e) => { e.target.style.display = 'none' }} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-px bg-gold" />
        <h2 className="text-xs font-mono tracking-[0.2em] text-obsidian/50 uppercase">{title}</h2>
      </div>
      {children}
    </div>
  )
}

function Field({ label, children, error }) {
  return (
    <div>
      <label className="block text-xs font-mono text-obsidian/50 tracking-widest mb-2 uppercase">{label}</label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}
