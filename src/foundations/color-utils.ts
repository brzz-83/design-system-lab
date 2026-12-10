export function normalizeHex(color: string): string {
  const value = color.trim();
  if (/^#[\da-f]{6}$/i.test(value)) return value.toUpperCase();
  if (/^#[\da-f]{3}$/i.test(value)) return '#' + value.slice(1).split('').map(c => c + c).join('').toUpperCase();
  const rgb = value.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (rgb) return '#' + rgb.slice(1, 4).map(n => Math.round(Number(n)).toString(16).padStart(2, '0')).join('').toUpperCase();
  throw new Error(`Unsupported color: ${color}`);
}

export function contrastRatio(first: string, second: string): number {
  function luminance(hex: string) {
    const value = normalizeHex(hex).slice(1);
    return [0, 2, 4].map(i => parseInt(value.slice(i, i + 2), 16) / 255)
      .map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)
      .reduce((sum, c, i) => sum + c * [.2126, .7152, .0722][i], 0);
  }
  const a = luminance(first), b = luminance(second);
  return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
}
