/** Category constellations for /bucket-2027. Positions are % of the top 3/4 sky. */

export type BucketCategoryId = 'tech' | 'travel' | 'health' | 'growth'

export type ConstellationSlot = {
  x: number
  y: number
}

export type SkySize = {
  width: number
  height: number
}

export type CatalogStar = {
  name: string
  raHours: number
  decDeg: number
}

export type BucketConstellation = {
  id: BucketCategoryId
  label: string
  shape: string
  stars: CatalogStar[]
  edges: Array<[number, number]>
  wishStars: [number, number, number]
  origin: ConstellationSlot
  /** Pixels per degree when the sky is 675px tall. */
  scale: number
}

type ProjectedStar = CatalogStar & ConstellationSlot

export const DEFAULT_SKY_SIZE: SkySize = { width: 1440, height: 675 }

const REFERENCE_SKY_HEIGHT = 675

function unwrapRa(raHours: number, refRa: number) {
  let ra = raHours
  if (ra - refRa > 12) ra -= 24
  if (ra - refRa < -12) ra += 24
  return ra
}

export function projectStars(
  stars: CatalogStar[],
  origin: ConstellationSlot,
  scale: number,
  size: SkySize = DEFAULT_SKY_SIZE,
): ProjectedStar[] {
  const refRa = stars[0]?.raHours ?? 0
  const unwrappedRa = stars.map((star) => unwrapRa(star.raHours, refRa))
  const ra0 = unwrappedRa.reduce((sum, ra) => sum + ra, 0) / unwrappedRa.length
  const dec0 = stars.reduce((sum, star) => sum + star.decDeg, 0) / stars.length
  const dec0Rad = (dec0 * Math.PI) / 180
  const narrow = size.width < 760 ? 0.7 : 1
  const pxPerDeg = scale * (size.height / REFERENCE_SKY_HEIGHT) * narrow

  return stars.map((star, index) => {
    const dRa = unwrappedRa[index] - ra0
    // Sky charts put east (increasing RA) on the left.
    const dxPx = -dRa * 15 * Math.cos(dec0Rad) * pxPerDeg
    const dyPx = -(star.decDeg - dec0) * pxPerDeg
    return {
      ...star,
      x: origin.x + (dxPx / size.width) * 100,
      y: origin.y + (dyPx / size.height) * 100,
    }
  })
}

export const BUCKET_CONSTELLATIONS: Record<BucketCategoryId, BucketConstellation> = {
  tech: {
    id: 'tech',
    label: '기술',
    shape: '오리온',
    origin: { x: 14, y: 40 },
    scale: 11.2,
    stars: [
      { name: 'Betelgeuse', raHours: 5.919, decDeg: 7.41 },
      { name: 'Bellatrix', raHours: 5.418, decDeg: 6.35 },
      { name: 'Meissa', raHours: 5.585, decDeg: 9.93 },
      { name: 'Mintaka', raHours: 5.533, decDeg: -0.3 },
      { name: 'Alnilam', raHours: 5.604, decDeg: -1.2 },
      { name: 'Alnitak', raHours: 5.679, decDeg: -1.94 },
      { name: 'Saiph', raHours: 5.796, decDeg: -9.67 },
      { name: 'Rigel', raHours: 5.242, decDeg: -8.2 },
    ],
    edges: [
      [2, 0],
      [2, 1],
      [0, 1],
      [0, 5],
      [1, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [3, 7],
      [7, 6],
    ],
    wishStars: [0, 4, 7],
  },
  growth: {
    id: 'growth',
    label: '배움',
    shape: '거문고',
    origin: { x: 36, y: 46 },
    scale: 34,
    stars: [
      { name: 'Vega', raHours: 18.616, decDeg: 38.78 },
      { name: 'Zeta1', raHours: 18.746, decDeg: 37.61 },
      { name: 'Delta2', raHours: 18.908, decDeg: 36.9 },
      { name: 'Sheliak', raHours: 18.835, decDeg: 33.36 },
      { name: 'Sulafat', raHours: 18.982, decDeg: 32.69 },
    ],
    edges: [
      [0, 1],
      [1, 3],
      [3, 4],
      [4, 2],
      [2, 0],
    ],
    // Vega, Delta2, Sulafat — the three corners far enough apart for wish labels.
    wishStars: [0, 2, 4],
  },
  travel: {
    id: 'travel',
    label: '여행',
    shape: '페가수스',
    origin: { x: 79, y: 36 },
    scale: 9.0,
    stars: [
      { name: 'Markab', raHours: 23.079, decDeg: 15.21 },
      { name: 'Scheat', raHours: 23.063, decDeg: 28.08 },
      { name: 'Alpheratz', raHours: 0.14, decDeg: 29.09 },
      { name: 'Algenib', raHours: 0.221, decDeg: 15.18 },
      { name: 'Enif', raHours: 21.736, decDeg: 9.88 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [0, 4],
    ],
    wishStars: [0, 1, 4],
  },
  health: {
    id: 'health',
    label: '건강',
    shape: '뱀주인',
    origin: { x: 64, y: 66 },
    scale: 7.0,
    stars: [
      { name: 'Rasalhague', raHours: 17.582, decDeg: 12.56 },
      { name: 'Cebalrai', raHours: 17.725, decDeg: 4.57 },
      { name: 'Sabik', raHours: 17.173, decDeg: -15.72 },
      { name: 'YedPrior', raHours: 16.239, decDeg: -3.69 },
      { name: 'YedPosterior', raHours: 16.305, decDeg: -4.69 },
      { name: 'Kappa', raHours: 16.961, decDeg: 9.38 },
      { name: 'Zeta', raHours: 16.619, decDeg: -10.57 },
      { name: 'Nu', raHours: 17.984, decDeg: -9.77 },
    ],
    edges: [
      [0, 5],
      [0, 1],
      [5, 4],
      [4, 3],
      [3, 6],
      [6, 2],
      [1, 7],
      [7, 2],
    ],
    wishStars: [0, 2, 1],
  },
}

export const BUCKET_CATEGORY_IDS = Object.keys(
  BUCKET_CONSTELLATIONS,
) as BucketCategoryId[]

export function isBucketCategoryId(value: unknown): value is BucketCategoryId {
  return typeof value === 'string' && value in BUCKET_CONSTELLATIONS
}

export function constellationStars(
  category: BucketCategoryId,
  size: SkySize = DEFAULT_SKY_SIZE,
): ProjectedStar[] {
  const constellation = BUCKET_CONSTELLATIONS[category]
  return projectStars(
    constellation.stars,
    constellation.origin,
    constellation.scale,
    size,
  )
}

export function constellationLabelAt(
  category: BucketCategoryId,
  size: SkySize = DEFAULT_SKY_SIZE,
): ConstellationSlot {
  const stars = constellationStars(category, size)
  const top = stars.reduce((min, star) => (star.y < min.y ? star : min), stars[0])
  return {
    x: BUCKET_CONSTELLATIONS[category].origin.x,
    y: Math.max(8, (top?.y ?? 20) - 5.5),
  }
}

export function constellationSlot(
  category: BucketCategoryId,
  slot: number,
  size: SkySize = DEFAULT_SKY_SIZE,
): ConstellationSlot {
  const constellation = BUCKET_CONSTELLATIONS[category]
  const stars = constellationStars(category, size)
  const starIndex = constellation.wishStars[slot]
  const star = starIndex == null ? undefined : stars[starIndex]
  if (star) return { x: star.x, y: star.y }
  const fallback = stars[stars.length - 1] ?? { x: 50, y: 30 }
  return {
    x: Math.min(92, fallback.x + 3),
    y: Math.min(82, fallback.y + 3),
  }
}
