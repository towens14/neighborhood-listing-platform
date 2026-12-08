import { useEffect, useState } from 'react';
import type { Property, Sponsor } from '../../shared/types';
import { PropertyCard } from './components/PropertyCard';
import { SearchFilters, type PropertyTypeFilter } from './components/SearchFilters';
import { SponsorBanner } from './components/SponsorBanner';

const API = '/api';

export default function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [sponsor, setSponsor] = useState<Sponsor | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [minPrice, setMinPrice] = useState('');
  const [propertyType, setPropertyType] =
    useState<PropertyTypeFilter>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setIsLoading(true);
    setError(null);

    const timeout = setTimeout(() => controller.abort(), 8000);

    async function fetchProperties() {
      try {
        const res = await fetch(`${API}/properties`, {
          signal: controller.signal
        });

        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }

        setProperties(await res.json());
      } catch {
        if (active) {
          setError(
            'Unable to load property listings right now. Our database may be temporarily offline.'
          );
        }
      } finally {
        clearTimeout(timeout);
        if (active) setIsLoading(false);
      }
    }

    let active = true;
    fetchProperties();

    fetch(`${API}/sponsors`, { signal: controller.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (active) setSponsor(data); })
      .catch(() => { if (active) setSponsor(null); });

    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [retry]);

  const filtered = properties.filter(property =>
    property.price >= Number(minPrice || 0) &&
    (propertyType === 'all' ||
      property.propertyType === propertyType)
  );

  function toggleFavorite(id: string) {
    setFavorites(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  }

  return (
    <main id="main-content"
      className="min-h-screen bg-slate-50 p-6 text-slate-900">
      <div className="mx-auto max-w-7xl space-y-6">

        <header>
          <h1 className="text-3xl font-bold">
            Featured Real Estate
          </h1>
          <p>Discover your next home with Oakridge Residences.</p>
        </header>

        <SearchFilters
          minPrice={minPrice}
          propertyType={propertyType}
          onMinPriceChange={setMinPrice}
          onPropertyTypeChange={setPropertyType}
          onReset={() => {
            setMinPrice('');
            setPropertyType('all');
          }}
        />

        {error && (
          <div role="alert" aria-live="assertive"
            className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-900">
            <h2 className="font-bold">
              Service Temporarily Unavailable
            </h2>
            <p className="mt-1">{error}</p>
            <button type="button"
              onClick={() => setRetry(value => value + 1)}
              className="mt-3 rounded-md bg-red-800 px-4 py-2 font-semibold text-white focus-visible:ring-2 focus-visible:ring-red-600">
              Retry Connection
            </button>
          </div>
        )}

        {sponsor && <SponsorBanner sponsor={sponsor} />}

        {isLoading && (
          <p role="status">Loading property listings...</p>
        )}

        {!isLoading && !error && (
          <>
            <p role="status" aria-live="polite">
              {filtered.length} properties found
            </p>

            <section aria-label="Property listings"
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map(property => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  isFavorite={favorites.includes(property.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </section>
          </>
        )}

      </div>
    </main>
  );
}
