import { useState } from 'react';
import { safeHttpsUrl } from '../utils/safeUrl';
import type { Property } from '../../../shared/types';

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function PropertyCard({
  property,
  isFavorite,
  onToggleFavorite,
}: PropertyCardProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const fallbackImage =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450'%3E%3Crect fill='%23e2e8f0' width='800' height='450'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle' fill='%23475569' font-size='24'%3EProperty Photo Unavailable%3C/text%3E%3C/svg%3E";

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(property.price);

  return (
    <article id={`property-${property.id}`} className="relative flex flex-col overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm transition-shadow focus-within:ring-2 focus-within:ring-blue-700 hover:shadow-md">
      <div className="relative aspect-video w-full overflow-hidden bg-slate-200">
        <img
          src={failedUrl === property.imageUrl ? fallbackImage : safeHttpsUrl(property.imageUrl) || fallbackImage}
          onError={() => setFailedUrl(property.imageUrl)}
          alt={failedUrl === property.imageUrl || !safeHttpsUrl(property.imageUrl) ? 'Property photo unavailable' : property.imageAlt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-md bg-slate-900/90 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          {property.propertyType.replace('-', ' ')}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">
              <a
                href={`#property-${property.id}`}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:underline"
              >
                {property.title}
              </a>
            </h2>

            <button
              type="button"
              onClick={() => onToggleFavorite(property.id)}
              aria-pressed={isFavorite}
              aria-label={`Save ${property.title} to saved properties`}
              className="relative z-10 shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-900 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {isFavorite ? '★ Saved' : '☆ Save'}
            </button>
          </div>

          <p className="mt-1 text-xl font-extrabold text-blue-900">
            {formattedPrice}
          </p>

          <p className="mt-1 text-sm text-slate-700">
            {property.address.street}, {property.address.city},{' '}
            {property.address.state} {property.address.zipCode}
          </p>
        </div>

        <dl className="mt-4 flex items-center gap-4 border-t border-slate-200 pt-3 text-sm font-medium text-slate-800">
          <div>
            <dt className="sr-only">Bedrooms</dt>
            <dd>{property.bedrooms} bd</dd>
          </div>
          <div>
            <dt className="sr-only">Bathrooms</dt>
            <dd>{property.bathrooms} ba</dd>
          </div>
          <div>
            <dt className="sr-only">Square Feet</dt>
            <dd>{property.squareFeet.toLocaleString()} sqft</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}