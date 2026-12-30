import type { Metadata } from 'next'
import { RequestOnly } from '@/components/RequestOnly'
import { readAllWishes } from '@/lib/bucket2027'
import BucketSky from './BucketSky'

export const instant = false

export const metadata: Metadata = {
  title: '2027 새해 버킷리스트',
  description: '밤하늘 별자리에 담은 2027 새해 소원',
  robots: { index: false, follow: false },
}

export default function Bucket2027Page() {
  const wishes = readAllWishes()
  return (
    <RequestOnly>
      <BucketSky initialWishes={wishes} />
    </RequestOnly>
  )
}
