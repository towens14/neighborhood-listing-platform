import type { Property } from '../types'

interface PropertyCardProps {
  property: Property
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const price = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(property.price)

  return (
    <article className="listing-card">
      <img
        className="listing-card-photo"
        src={property.imageUrl}
        alt={property.imageAlt}
        width={850}
        height={535}
        decoding="async"
      />
      <div className="listing-card-content">
        <p className="listing-card-price">{price}</p>
        <h3>{property.title}</h3>
        <address>{property.address}</address>
        <ul aria-label="Property features">
          <li>{property.bedrooms} {property.bedrooms === 1 ? 'bed' : 'beds'}</li>
          <li>{property.bathrooms} {property.bathrooms === 1 ? 'bath' : 'baths'}</li>
        </ul>
        <a href={property.listingUrl} aria-label={`Read the demo notice for ${property.title}`}>
          Demo listing <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}
