import { useState, useEffect } from 'react'
import defaultProperties from '../data/properties.json'

export function useProperties() {
  const [userProperties, setUserProperties] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ep_user_properties') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('ep_user_properties', JSON.stringify(userProperties))
  }, [userProperties])

  const allProperties = [...defaultProperties, ...userProperties]

  const addProperty = (property) => {
    const newProp = {
      ...property,
      id: Date.now(),
      featured: false,
      agent: {
        name: 'You',
        phone: '',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80'
      }
    }
    setUserProperties((prev) => [newProp, ...prev])
    return newProp
  }

  return { allProperties, addProperty, userProperties }
}
