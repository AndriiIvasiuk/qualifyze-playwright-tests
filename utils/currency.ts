export function dollarsToCents(value: string): number {
  const amount = value.match(/[\d.]+/)?.[0];
  if (!amount) {
    throw new Error(`Cannot parse currency amount from: ${value}`);
  }

  return Math.round(Number(amount) * 100);
}
