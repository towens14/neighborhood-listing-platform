'use client'

import { useState } from 'react'
import generatedProperties from '../data/generated/properties.json'
import { PropertyListSchema } from './schemas/property'
import PropertyCard from './components/PropertyCard'
import SearchFilters, { type FilterValues } from './components/SearchFilters'
import SponsorBanner from './components/SponsorBanner'
import type { Property, Sponsor } from './types'

const listingPhotos: Record<string, string> = {
  'PROP-001': 'cottage',
  'PROP-002': 'apartment',
  'PROP-003': 'family-home',
  'PROP-004': 'townhouse',
  'PROP-005': 'sunny-bungalow',
}

const validation = PropertyListSchema.safeParse(generatedProperties)

const properties: Property[] = validation.success
  ? validation.data.map((property) => ({
      id: property.property_id,
      title: property.title,
      address: `${property.address.street}, ${property.address.city}, ${property.address.state} ${property.zip_code}`,
      price: property.price,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      imageUrl: `/images/${listingPhotos[property.property_id] ?? 'sunny-bungalow'}.webp`,
      imageAlt: '',
      listingUrl: '#demo-listing-notice',
    }))
  : []

const sponsor: Sponsor = {
  businessName: 'Neighborhood Home Services',
  message: 'Explore local help for your next move.',
  websiteUrl:
    'https://www.google.com/maps/search/moving+services+Los+Angeles/',
}

function App() {
  const [filters, setFilters] = useState<FilterValues>({
    minBedrooms: 0,
    maxPrice: 0,
  })

  const visibleProperties = properties.filter(
    (property) =>
      property.bedrooms >= filters.minBedrooms &&
      (filters.maxPrice === 0 || property.price <= filters.maxPrice),
  )

  return (
    <main className="listing-home">
      <header className="listing-hero">
        <div className="hero-content">
          <h1>Find a place to <em>call home.</em></h1>
          <p>Explore homes and discover local services for your next move.</p>
          <a href="#listings-heading" className="hero-link">Browse properties <span aria-hidden="true">↓</span></a>
        </div>
      </header>

      <SearchFilters onSearch={setFilters} />

      <section className="listing-results" aria-labelledby="listings-heading">
        <div className="listing-heading">
          <div>
            <h2 id="listings-heading">Available properties</h2>
            <p id="demo-listing-notice">Fictional listings with representative photos. No properties are offered for sale.</p>
          </div>
          {validation.success && (
            <p className="result-count" role="status">
              {visibleProperties.length} {visibleProperties.length === 1 ? 'property' : 'properties'}
            </p>
          )}
        </div>

        {!validation.success ? (
          <p className="listing-feedback" role="alert">
            Listing data could not be loaded because it failed validation.
          </p>
        ) : visibleProperties.length > 0 ? (
          <div className="listing-grid">
            {visibleProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <p className="listing-feedback">No properties match those filters. Try another search.</p>
        )}
      </section>

      <SponsorBanner sponsor={sponsor} />
    </main>
  )
}

export default App
