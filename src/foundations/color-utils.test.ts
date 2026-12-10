import { describe, expect, it } from 'vitest';
import { contrastRatio, normalizeHex } from './color-utils';
import { paletteTokens, semanticColors } from './color-data';

describe('Foundation color data', () => {
  it('covers five complete scales and resolves every semantic reference', () => {
    expect(paletteTokens).toHaveLength(57);
    const names = new Set(paletteTokens.map(t => t.name));
    expect(names.size).toBe(57);
    for (const scale of ['gray', 'purple', 'red', 'orange', 'green']) {
      expect(paletteTokens.filter(t => t.name.startsWith(scale + '/'))).toHaveLength(11);
    }
    for (const semantic of semanticColors) expect(names.has(semantic.primitive as typeof paletteTokens[number]['name'])).toBe(true);
  });

  it('calculates WCAG luminance contrast without rounding the pass threshold', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBe(21);
    expect(contrastRatio('#121212', '#121212')).toBe(1);
    expect(contrastRatio('#757575', '#EEEEEE')).toBeLessThan(4.5);
    for (const foreground of ['#121212', '#616161']) {
      for (const background of ['#FFFFFF', '#F5F5F5', '#EEEEEE']) {
        expect(contrastRatio(foreground, background)).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('normalizes browser RGB and HEX values', () => {
    expect(normalizeHex('rgb(198, 79, 24)')).toBe('#C64F18');
    expect(normalizeHex('#fff')).toBe('#FFFFFF');
    expect(normalizeHex(' #673ab7 ')).toBe('#673AB7');
    expect(() => normalizeHex('var(--missing)')).toThrow();
  });
});
