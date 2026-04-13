export const formatPrice = (price, status = 'For Sale') => {
  if (status === 'For Rent') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price) + '/mo'
  }
  if (price >= 1000000) {
    return '$' + (price / 1000000).toFixed(price % 1000000 === 0 ? 0 : 1) + 'M'
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
}

export const formatArea = (area) =>
  new Intl.NumberFormat('en-US').format(area)

export const propertyTypes = ['All', 'Apartment', 'Villa', 'Penthouse', 'Estate', 'Townhome', 'Loft', 'House']
export const statusTypes = ['All', 'For Sale', 'For Rent']
export const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'area-desc', label: 'Largest First' },
  { value: 'newest', label: 'Newest Built' },
]
