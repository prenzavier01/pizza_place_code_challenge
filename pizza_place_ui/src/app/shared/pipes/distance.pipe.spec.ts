import { expect, describe, it, beforeEach } from 'vitest';
import { DistancePipe } from './distance.pipe';

describe('DistancePipe', () => {
  let pipe: DistancePipe;

  beforeEach(() => {
    pipe = new DistancePipe();
  });

  it('transforms number to distance string (no decimals)', () => {
    const result = pipe.transform(1234.567);
    expect(result).toBe('1,234');
  });

  it('transforms string numeric value', () => {
    const result = pipe.transform('9876.5');
    expect(result).toBe('9,876');
  });

  it('handles negative numbers', () => {
    const result = pipe.transform(-1234.5);
    // negative formatting should keep the sign and integer part
    expect(result.startsWith('-')).toBe(true);
  });

  it('returns "-" for invalid input', () => {
    // @ts-ignore
    const result = pipe.transform(NaN);
    expect(result).toBe('-');
  });
});