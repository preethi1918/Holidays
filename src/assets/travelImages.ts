// Client-only image imports so Vite bundles our generated local travel photography for dev & production.
import heroAdventureBanner from './images/hero_adventure_banner_1796909574192.jpg';
import pkgKeralaBackwaters from './images/pkg_kerala_backwaters_1796909575165.jpg';
import pkgDubaiSkyline from './images/pkg_dubai_skyline_1796909575066.jpg';
import pkgBaliTerraces from './images/pkg_bali_terraces_1796909574184.jpg';
import pkgSwissAlps from './images/pkg_swiss_alps_1796909575853.jpg';
import pkgMaldivesHoneymoon from './images/pkg_maldives_honeymoon_1796909591152.jpg';

export const TRAVEL_IMAGES = {
  heroAdventure: heroAdventureBanner,
  kerala: pkgKeralaBackwaters,
  dubai: pkgDubaiSkyline,
  bali: pkgBaliTerraces,
  swiss: pkgSwissAlps,
  maldives: pkgMaldivesHoneymoon,
} as const;

/**
 * Resolves any stored image path or external URL to our bundled local high-res photography
 * when matching known destinations/keys, guaranteeing fast, crisp, zero-broken-image rendering.
 */
export function resolveTravelImage(src?: string, fallbackKey?: keyof typeof TRAVEL_IMAGES): string {
  if (!src) {
    return fallbackKey ? TRAVEL_IMAGES[fallbackKey] : TRAVEL_IMAGES.heroAdventure;
  }

  const lower = src.toLowerCase();
  if (lower.includes('hero_adventure_banner') || lower === 'hero' || lower.includes('1540959733332') || lower.includes('1436491865332')) return TRAVEL_IMAGES.heroAdventure;
  if (lower.includes('kerala') || lower.includes('backwater') || lower.includes('goa') || lower.includes('1559592413') || lower.includes('1540555700478')) return TRAVEL_IMAGES.kerala;
  if (lower.includes('dubai') || lower.includes('1512453979798') || lower.includes('1518684079') || lower.includes('1580674684081') || lower.includes('1546412414') || lower.includes('1566073771259') || lower.includes('1542314831') || lower.includes('1590490360182')) return TRAVEL_IMAGES.dubai;
  if (lower.includes('bali') || lower.includes('1537996194471') || lower.includes('1518548419970') || lower.includes('1555400038') || lower.includes('1544644181') || lower.includes('1582719478250')) return TRAVEL_IMAGES.bali;
  if (lower.includes('swiss') || lower.includes('alps') || lower.includes('1530122037265') || lower.includes('1506744038136') || lower.includes('1527668752968') || lower.includes('himachal') || lower.includes('kashmir') || lower.includes('manali') || lower.includes('ladakh') || lower.includes('1503899036084')) return TRAVEL_IMAGES.swiss;
  if (lower.includes('maldives') || lower.includes('honeymoon') || lower.includes('1514282401047') || lower.includes('1570077188670') || lower.includes('andaman') || lower.includes('1589394815804') || lower.includes('1571896349842')) return TRAVEL_IMAGES.maldives;

  if (src.startsWith('/src/assets/images/')) {
    // Fallback if a specific generated file path wasn't caught above
    return fallbackKey ? TRAVEL_IMAGES[fallbackKey] : TRAVEL_IMAGES.heroAdventure;
  }

  return src;
}
