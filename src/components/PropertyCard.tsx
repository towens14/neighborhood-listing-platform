'use client'

import { useCallback, useState } from 'react'
import type { Property } from '../types'

interface PropertyCardProps {
  property: Property
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const [imageFailed, setImageFailed] = useState(false)

  const checkImage = useCallback((image: HTMLImageElement | null) => {
    // The request can fail before React attaches the error handler.
    if (image?.complete && image.naturalWidth === 0) {
      setImageFailed(true)
    }
  }, [])

  const price = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(property.price)

  return (
    <article className="listing-card">
      <img
        ref={checkImage}
        width={768}
        height={576}
        className="listing-card-photo"
        decoding="async"
        src={imageFailed ? '/images/property-placeholder.svg' : property.imageUrl}
        srcSet={imageFailed ? undefined : property.imageSrcSet}
        sizes={
          !imageFailed && property.imageSrcSet
            ? '(min-width: 1232px) 382px, (min-width: 1024px) calc((100vw - 80px) / 3 - 2px), (min-width: 768px) calc((100vw - 56px) / 2 - 2px), calc(100vw - 34px)'
            : undefined
        }
        alt={imageFailed ? 'Property photo unavailable' : property.imageAlt}
        onError={() => setImageFailed(true)}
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
