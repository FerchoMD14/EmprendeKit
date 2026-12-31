import { describe, expect, it } from 'vitest';
import { breakEven, grossMargin, parseNumber, productionCost, sellingPrice } from '../src/formulas';

describe('productionCost', () => {
  it('sums all batch costs and divides by units', () => expect(productionCost(100, 25, 75, 0, 10)).toEqual({ total: 200, unitCost: 20, quantity: 10 }));
  it('preserves precision in intermediate calculations', () => expect(productionCost(1, 0, 0, 0, 3)?.unitCost).toBeCloseTo(1 / 3));
  it.each([0, -1, 1.5, NaN])('rejects an invalid quantity (%s)', quantity => expect(productionCost(1, 0, 0, 0, quantity)).toBeNull());
  it('rejects negative or nonfinite cost', () => { expect(productionCost(-1, 0, 0, 0, 1)).toBeNull(); expect(productionCost(Infinity, 0, 0, 0, 1)).toBeNull(); });
});

describe('sellingPrice', () => {
  it('calculates margin on price, not markup on cost', () => expect(sellingPrice(20, 60)).toEqual({ price: 50, profit: 30, actualMargin: 60 }));
  it('rounds the suggested price up', () => { const result = sellingPrice(10, 33)!; expect(result.price).toBe(14.93); expect(result.actualMargin).toBeGreaterThanOrEqual(33); });
  it('handles an exact cent without rounding to an additional cent', () => expect(sellingPrice(0.1, 0)?.price).toBe(0.1));
  it.each([100, -1, NaN, Infinity])('rejects an invalid margin (%s)', margin => expect(sellingPrice(20, margin)).toBeNull());
  it('rejects zero cost', () => expect(sellingPrice(0, 60)).toBeNull());
});

describe('grossMargin', () => {
  it('calculates unit margin, total profit and markup separately', () => expect(grossMargin(20, 50, 100)).toEqual({ unitProfit: 30, revenue: 5000, totalCost: 2000, totalProfit: 3000, margin: 60, markup: 150 }));
  it('allows zero units', () => expect(grossMargin(20, 50, 0)?.revenue).toBe(0));
  it('identifies losses', () => expect(grossMargin(30, 20, 3)?.margin).toBe(-50));
  it('does not divide by a zero cost', () => expect(grossMargin(0, 20, 1)?.markup).toBeNull());
  it('rejects zero price and fractional quantities', () => { expect(grossMargin(20, 0, 1)).toBeNull(); expect(grossMargin(20, 50, 0.5)).toBeNull(); });
});

describe('breakEven', () => {
  it('calculates the exact break-even units', () => expect(breakEven(1500, 50, 20)).toEqual({ kind: 'reachable', quantity: 50, revenue: 2500, contribution: 30 }));
  it('rounds up to the next full unit', () => expect(breakEven(100, 50, 20)).toEqual({ kind: 'reachable', quantity: 4, revenue: 200, contribution: 30 }));
  it('detects nonpositive contribution', () => { expect(breakEven(1500, 20, 20)).toEqual({ kind: 'unreachable', contribution: 0 }); expect(breakEven(1500, 20, 25)).toEqual({ kind: 'unreachable', contribution: -5 }); });
  it('handles zero fixed costs', () => expect(breakEven(0, 50, 20)).toEqual({ kind: 'reachable', quantity: 0, revenue: 0, contribution: 30 }));
  it('rejects invalid amounts', () => { expect(breakEven(-1, 50, 20)).toBeNull(); expect(breakEven(100, 0, 20)).toBeNull(); });
});

describe('parseNumber', () => {
  it('does not turn an empty input into a zero', () => expect(Number.isNaN(parseNumber(''))).toBe(true));
  it('accepts a valid zero or decimal', () => { expect(parseNumber('0')).toBe(0); expect(parseNumber('0.25')).toBe(0.25); });
});
