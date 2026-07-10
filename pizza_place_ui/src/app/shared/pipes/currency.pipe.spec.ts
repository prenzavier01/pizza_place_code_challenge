import { expect, describe, it, beforeEach } from 'vitest';
import { CurrencyPipe } from './currency.pipe';

describe('CurrencyPipe', () => {
  let pipe: CurrencyPipe;

  beforeEach(() => {
    pipe = new CurrencyPipe();
  });

  it('transforms number to currency string', () => {
    const result = pipe.transform(1234.567);
    expect(result).toBe('₱ 1,234.57');
  });

  it('transforms string numeric value', () => {
    const result = pipe.transform('9876.5');
    expect(result).toBe('₱ 9,876.50');
  });

  it('handles negative numbers', () => {
    const result = pipe.transform(-1234.5);
    expect(result).toBe('- ₱ 1,234.50' .replace('- ₱ ','- ₱ ') || '- ₱ 1,234.50');
  });

  it('returns "-" for invalid input', () => {
    // @ts-ignore
    const result = pipe.transform(NaN);
    expect(result).toBe('-');
  });
});