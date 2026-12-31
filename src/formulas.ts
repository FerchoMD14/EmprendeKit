/** Las funciones no redondean los costos intermedios. El precio sugerido sí se redondea hacia arriba al centavo. */
const nonNegative = (n: number) => Number.isFinite(n) && n >= 0;
const positive = (n: number) => Number.isFinite(n) && n > 0;
const units = (n: number) => Number.isSafeInteger(n) && n >= 0;

export function productionCost(materials: number, packaging: number, labor: number, other: number, quantity: number) {
  if (![materials, packaging, labor, other].every(nonNegative) || !units(quantity) || quantity === 0) return null;
  const total = materials + packaging + labor + other;
  if (!Number.isFinite(total)) return null;
  return { total, unitCost: total / quantity, quantity };
}

export function sellingPrice(cost: number, targetMargin: number) {
  if (!positive(cost) || !nonNegative(targetMargin) || targetMargin >= 100) return null;
  const raw = cost / (1 - targetMargin / 100);
  const cents = Math.ceil(raw * 100 - Number.EPSILON * Math.max(1, raw * 100) * 2);
  if (!Number.isSafeInteger(cents) || cents <= 0) return null;
  const price = cents / 100;
  const profit = price - cost;
  return { price, profit, actualMargin: profit / price * 100 };
}

export function grossMargin(cost: number, price: number, quantity: number) {
  if (!nonNegative(cost) || !positive(price) || !units(quantity)) return null;
  const unitProfit = price - cost;
  const revenue = price * quantity;
  const totalCost = cost * quantity;
  const totalProfit = unitProfit * quantity;
  const margin = unitProfit / price * 100;
  const markup = cost > 0 ? unitProfit / cost * 100 : null;
  if (![revenue, totalCost, totalProfit, margin].every(Number.isFinite) || (markup !== null && !Number.isFinite(markup))) return null;
  return { unitProfit, revenue, totalCost, totalProfit, margin, markup };
}

export function breakEven(fixed: number, price: number, variableCost: number) {
  if (!nonNegative(fixed) || !positive(price) || !nonNegative(variableCost)) return null;
  const contribution = price - variableCost;
  if (contribution <= 0) return { kind: 'unreachable' as const, contribution };
  const exact = fixed / contribution;
  // Evita pasar a una unidad adicional por un error binario cercano a un entero.
  const quantity = Math.max(0, Math.ceil(exact - Number.EPSILON * Math.max(1, exact) * 2));
  const revenue = quantity * price;
  if (!Number.isSafeInteger(quantity) || !Number.isFinite(revenue)) return null;
  return { kind: 'reachable' as const, quantity, revenue, contribution };
}

export function parseNumber(input: string): number {
  if (input.trim() === '') return NaN;
  return Number(input);
}
