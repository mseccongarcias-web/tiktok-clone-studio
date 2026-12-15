/** Integer-cent arithmetic keeps reference prices stable across quantities. */
export function checkoutTotals(units: number, quantity: number) {
  const count = Math.max(1, Math.floor(units)) * Math.max(1, Math.floor(quantity));
  return { total: 3690 * count / 100, original: 5990 * count / 100, discount: 2300 * count / 100 };
}
