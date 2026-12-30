import { NextRequest, NextResponse } from 'next/server'
import { isAuthoringEnabled } from '@/lib/isAuthoringEnabled'
import { isSafeWishId, readWish, updateWishMarkdown } from '@/lib/bucket2027'

type Params = { params: Promise<{ id: string }> }

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params
  if (!isSafeWishId(id)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
  const wish = readWish(id)
  if (!wish) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(wish)
}

export async function PUT(req: NextRequest, { params }: Params) {
  if (!isAuthoringEnabled(req.nextUrl.hostname)) {
    return NextResponse.json({ error: 'Authoring disabled' }, { status: 403 })
  }

  const { id } = await params
  if (!isSafeWishId(id)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  const body = (await req.json()) as { markdown?: unknown }
  if (typeof body.markdown !== 'string') {
    return NextResponse.json({ error: 'markdown required' }, { status: 400 })
  }
  if (body.markdown.length > 20000) {
    return NextResponse.json({ error: 'markdown too long' }, { status: 400 })
  }

  const updated = updateWishMarkdown(id, body.markdown)
  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(updated)
}
