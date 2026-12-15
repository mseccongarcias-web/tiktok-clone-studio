import { describe, expect, it } from 'vitest';
import { checkoutTotals } from '@/lib/checkout';
describe('Reference checkout prices', () => {
  it('preserves the recorded single-unit price and discount', () => {
    expect(checkoutTotals(1, 1)).toEqual({ total: 36.9, original: 59.9, discount: 23 });
  });
  it('updates quantity without floating point currency errors', () => {
    expect(checkoutTotals(1, 2)).toEqual({ total: 73.8, original: 119.8, discount: 46 });
  });
});
