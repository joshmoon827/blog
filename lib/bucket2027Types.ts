import type { BucketCategoryId } from '@/lib/bucket2027Constellations'

export type BucketWish = {
  id: string
  title: string
  icon: string
  category: BucketCategoryId
  slot: number
  dummy: boolean
  markdown: string
}
