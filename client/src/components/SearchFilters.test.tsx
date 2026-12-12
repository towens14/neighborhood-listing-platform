import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SearchFilters } from './SearchFilters';

describe('SearchFilters accessibility', () => {
  it('labels controls and reports invalid price', () => {
    const onReset = vi.fn();
    render(<SearchFilters minPrice="-1" propertyType="all" priceError="Invalid price" onMinPriceChange={vi.fn()} onPropertyTypeChange={vi.fn()} onReset={onReset} />);
    const price = screen.getByLabelText('Minimum Price ($)');
    expect(price.getAttribute('aria-invalid')).toBe('true');
    expect(price.getAttribute('aria-describedby')).toBe('min-price-error');
    expect(screen.getByRole('alert').textContent).toBe('Invalid price');
    expect(screen.getByLabelText('Property Type')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Reset Filters' }));
    expect(onReset).toHaveBeenCalledOnce();
  });
});
