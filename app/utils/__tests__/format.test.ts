import { formatPrice } from '../format';

describe('formatPrice', () => {
  it('puts the currency before the price', () => {
    expect(formatPrice(250, 'AED')).toBe('AED 250');
  });

  it('works with zero', () => {
    expect(formatPrice(0, 'USD')).toBe('USD 0');
  });
});
