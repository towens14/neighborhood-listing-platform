import { useEffect, useState } from 'react';
import type { Property, Sponsor } from '../../shared/types';
import { PropertyCard } from './components/PropertyCard';
import { SearchFilters, type PropertyTypeFilter } from './components/SearchFilters';
import { SponsorBanner } from './components/SponsorBanner';

const API = '/api';
const validTypes = ['all', 'single-family', 'condo', 'townhouse'];
const initialParams = new URLSearchParams(window.location.search);
const initialType = initialParams.get('propertyType') || 'all';
const favoritesKey = 'oakridge-favorites';

export default function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [sponsor, setSponsor] = useState<Sponsor | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [minPrice, setMinPrice] = useState(initialParams.get('minPrice') || '');
  const [propertyType, setPropertyType] =
    useState<PropertyTypeFilter>(validTypes.includes(initialType) ? initialType as PropertyTypeFilter : 'all');
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(favoritesKey) || '[]');
      return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string') : [];
    } catch { return []; }
  });
  const [retry, setRetry] = useState(0);

  const priceError = minPrice !== '' && (!/^\d+$/.test(minPrice) || Number(minPrice) > 2147483647)
    ? 'Enter a non-negative whole number up to 2,147,483,647.' : undefined;

  useEffect(() => {
    try { localStorage.setItem(favoritesKey, JSON.stringify(favorites)); } catch { /* memory fallback */ }
  }, [favorites]);

  useEffect(() => {
    if (priceError) { setIsLoading(false); setError(null); return; }
    const params = new URLSearchParams(window.location.search);
    if (minPrice) params.set('minPrice', minPrice); else params.delete('minPrice');
    if (propertyType !== 'all') params.set('propertyType', propertyType); else params.delete('propertyType');
    window.history.replaceState(null, '', window.location.pathname + (params.size ? '?' + params : '') + window.location.hash);
    const controller = new AbortController();

    setIsLoading(true);
    setError(null);

    let timeout: ReturnType<typeof setTimeout> | undefined;

    async function fetchProperties() {
      try {
        const res = await fetch(`${API}/properties?${params}`, {
          signal: controller.signal
        });

        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }

        const data: Property[] = await res.json();
        if (active) setProperties(data);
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
    const debounce = setTimeout(() => {
      timeout = setTimeout(() => controller.abort(), 8000);
      void fetchProperties();
    }, 300);


    return () => {
      active = false;
      clearTimeout(debounce);
      clearTimeout(timeout);
      controller.abort();
    };
  }, [retry, minPrice, propertyType, priceError]);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    let active = true;
    fetch(`${API}/sponsors`, { signal: controller.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (active) setSponsor(data); })
      .catch(() => { if (active) setSponsor(null); })
      .finally(() => clearTimeout(timeout));
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [retry]);

  const filtered = properties;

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
          priceError={priceError}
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

        <p role="status" aria-live="polite" aria-atomic="true">
          {priceError ? 'Search paused until the minimum price is valid.' : isLoading ? 'Loading property listings...' : error ? '' : `${filtered.length} properties found`}
        </p>

        {!isLoading && !error && !priceError && (
          <>
            {filtered.length === 0 && <p>No properties match your filters. Try resetting them.</p>}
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
