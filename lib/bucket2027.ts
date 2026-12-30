import fs from 'fs'
import path from 'path'
import { parseMarkdownWithFrontmatter } from '@/lib/parseFrontmatter'
import {
  isBucketCategoryId,
  type BucketCategoryId,
} from '@/lib/bucket2027Constellations'
import type { BucketWish } from '@/lib/bucket2027Types'

const WISH_DIR = path.join(process.cwd(), 'content', 'bucket-2027')
const ID_RE = /^[a-z0-9-]+$/

function wishPath(id: string): string {
  return path.join(WISH_DIR, `${id}.md`)
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function parseWishFile(id: string, raw: string): BucketWish | null {
  const parsed = parseMarkdownWithFrontmatter(raw)
  const fm = parsed.frontmatter.raw
  const categoryRaw = asString(fm.category, 'growth')
  const category: BucketCategoryId = isBucketCategoryId(categoryRaw)
    ? categoryRaw
    : 'growth'

  return {
    id,
    title: parsed.frontmatter.title || asString(fm.title) || id,
    icon: asString(fm.icon, '✦') || '✦',
    category,
    slot: asNumber(fm.slot, 0),
    dummy: fm.dummy === true,
    markdown: parsed.body.trim(),
  }
}

export function isSafeWishId(id: string): boolean {
  return ID_RE.test(id)
}

export function readAllWishes(): BucketWish[] {
  if (!fs.existsSync(WISH_DIR)) return []
  const files = fs
    .readdirSync(WISH_DIR)
    .filter((name) => name.endsWith('.md') && name.toLowerCase() !== 'readme.md')
    .sort()

  const wishes: BucketWish[] = []
  for (const file of files) {
    const id = file.replace(/\.md$/, '')
    if (!isSafeWishId(id)) continue
    const raw = fs.readFileSync(path.join(WISH_DIR, file), 'utf-8')
    const wish = parseWishFile(id, raw)
    if (wish) wishes.push(wish)
  }
  return wishes
}

export function readWish(id: string): BucketWish | null {
  if (!isSafeWishId(id)) return null
  const file = wishPath(id)
  if (!fs.existsSync(file)) return null
  return parseWishFile(id, fs.readFileSync(file, 'utf-8'))
}

function splitFrontmatter(raw: string): { frontmatter: string; body: string } {
  const text = raw.replace(/^\uFEFF/, '')
  if (!text.startsWith('---')) {
    return { frontmatter: '', body: text }
  }
  const end = text.indexOf('\n---', 3)
  if (end === -1) {
    return { frontmatter: '', body: text }
  }
  return {
    frontmatter: text.slice(0, end + 4),
    body: text.slice(end + 4).replace(/^\n/, ''),
  }
}

/** Persist only the markdown body; keep title/icon/category/slot/dummy frontmatter. */
export function updateWishMarkdown(id: string, markdown: string): BucketWish | null {
  if (!isSafeWishId(id)) return null
  const file = wishPath(id)
  if (!fs.existsSync(file)) return null
  const raw = fs.readFileSync(file, 'utf-8')
  const { frontmatter } = splitFrontmatter(raw)
  const nextBody = markdown.replace(/\s+$/, '') + '\n'
  const next = frontmatter
    ? `${frontmatter}\n\n${nextBody}`
    : nextBody
  fs.writeFileSync(file, next, 'utf-8')
  return parseWishFile(id, next)
}
