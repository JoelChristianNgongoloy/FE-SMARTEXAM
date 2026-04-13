/**
 * Generate a local SVG avatar with initials — no external service needed.
 * Produces a consistent color per name (deterministic hash).
 */
export function getLocalAvatar(name: string, size = 80): string {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  let hash = 0;
  for (const char of name) hash = char.charCodeAt(0) + ((hash << 5) - hash);
  const hue = Math.abs(hash % 360);
  const bg = `hsl(${hue},60%,85%)`;
  const fg = `hsl(${hue},60%,30%)`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="100%" height="100%" fill="${bg}" rx="${size / 2}"/><text x="50%" y="50%" dy=".1em" fill="${fg}" font-family="system-ui,sans-serif" font-size="${size * 0.4}" font-weight="600" text-anchor="middle" dominant-baseline="middle">${initials}</text></svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
