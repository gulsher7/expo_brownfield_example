export function getSimpsonsImageUrl(
  imagePath: string | undefined,
  size: 200 | 500 | 1280 = 500
): string | null {
  if (!imagePath) {
    return null;
  }

  return `https://cdn.thesimpsonsapi.com/${size}${imagePath}`;
}
