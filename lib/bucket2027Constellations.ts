/** Category constellations for /bucket-2027. Positions are % of the top 3/4 sky. */

export type BucketCategoryId = 'tech' | 'travel' | 'health' | 'growth'

export type ConstellationSlot = {
  x: number
  y: number
}

export type BucketConstellation = {
  id: BucketCategoryId
  label: string
  shape: string
  slots: ConstellationSlot[]
  edges: Array<[number, number]>
  labelAt: ConstellationSlot
}

export const BUCKET_CONSTELLATIONS: Record<BucketCategoryId, BucketConstellation> = {
  tech: {
    id: 'tech',
    label: '기술',
    shape: '코드 꺾쇠',
    labelAt: { x: 11, y: 10 },
    slots: [
      { x: 14, y: 20 },
      { x: 27, y: 33 },
      { x: 14, y: 46 },
    ],
    edges: [
      [0, 1],
      [1, 2],
    ],
  },
  growth: {
    id: 'growth',
    label: '배움',
    shape: '펼친 책',
    labelAt: { x: 51, y: 27 },
    slots: [
      { x: 42, y: 34 },
      { x: 51, y: 40 },
      { x: 60, y: 34 },
    ],
    edges: [
      [0, 1],
      [1, 2],
    ],
  },
  travel: {
    id: 'travel',
    label: '여행',
    shape: '비행 화살',
    labelAt: { x: 76, y: 9 },
    slots: [
      { x: 72, y: 22 },
      { x: 88, y: 16 },
      { x: 80, y: 32 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  health: {
    id: 'health',
    label: '건강',
    shape: '산 능선',
    labelAt: { x: 50, y: 50 },
    slots: [
      { x: 38, y: 64 },
      { x: 50, y: 54 },
      { x: 62, y: 64 },
    ],
    edges: [
      [0, 1],
      [1, 2],
    ],
  },
}

export const BUCKET_CATEGORY_IDS = Object.keys(
  BUCKET_CONSTELLATIONS,
) as BucketCategoryId[]

export function isBucketCategoryId(value: unknown): value is BucketCategoryId {
  return typeof value === 'string' && value in BUCKET_CONSTELLATIONS
}

export function constellationSlot(
  category: BucketCategoryId,
  slot: number,
): ConstellationSlot {
  const constellation = BUCKET_CONSTELLATIONS[category]
  const known = constellation.slots[slot]
  if (known) return known
  const extra = slot - constellation.slots.length
  const origin = constellation.slots[constellation.slots.length - 1] ?? {
    x: 50,
    y: 30,
  }
  return {
    x: Math.min(92, origin.x + 4 + extra * 3),
    y: Math.min(66, origin.y + 3),
  }
}
