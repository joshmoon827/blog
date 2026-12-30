'use client'

import { useEffect, useMemo, useState } from 'react'
import { renderArticleBody } from '@/lib/renderArticleBody'
import { isAuthoringEnabled } from '@/lib/isAuthoringEnabled'
import {
  BUCKET_CATEGORY_IDS,
  BUCKET_CONSTELLATIONS,
  constellationSlot,
} from '@/lib/bucket2027Constellations'
import type { BucketWish } from '@/lib/bucket2027Types'
import JeyaScene from './JeyaScene'
import styles from './bucket-2027.module.css'

type Props = {
  initialWishes: BucketWish[]
}

export default function BucketSky({ initialWishes }: Props) {
  const [wishes, setWishes] = useState(initialWishes)
  const [openId, setOpenId] = useState<string | null>(null)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const canEdit = isAuthoringEnabled()

  const openWish = wishes.find((wish) => wish.id === openId) ?? null

  const placed = useMemo(
    () =>
      wishes.map((wish) => ({
        wish,
        pos: constellationSlot(wish.category, wish.slot),
      })),
    [wishes],
  )

  useEffect(() => {
    document.body.setAttribute('data-bucket-sky', '2027')
    return () => document.body.removeAttribute('data-bucket-sky')
  }, [])

  useEffect(() => {
    if (!openWish) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openWish])

  function closeModal() {
    setOpenId(null)
    setEditing(false)
    setError('')
  }

  function openStar(wish: BucketWish) {
    setOpenId(wish.id)
    setEditing(false)
    setDraft(wish.markdown)
    setError('')
  }

  async function saveWish() {
    if (!openWish) return
    setSaving(true)
    setError('')
    try {
      const res = await fetch(`/api/bucket-2027/${openWish.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markdown: draft }),
      })
      const data = (await res.json()) as BucketWish & { error?: string }
      if (!res.ok) throw new Error(data.error || '저장하지 못했습니다.')
      setWishes((prev) =>
        prev.map((wish) => (wish.id === data.id ? { ...wish, markdown: data.markdown } : wish)),
      )
      setEditing(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : '저장하지 못했습니다.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className={styles.page} data-bucket-sky="2027">
      <section className={styles.sky} aria-label="소원 별자리">
        <header className={styles.header}>
          <p className={styles.kicker}>2027</p>
          <h1 className={styles.title}>새해 버킷리스트</h1>
          <p className={styles.subtitle}>별자리를 눌러 올해의 소원을 열어 보세요</p>
        </header>

        <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none">
          {BUCKET_CATEGORY_IDS.map((id) => {
            const constellation = BUCKET_CONSTELLATIONS[id]
            return constellation.edges.map(([a, b]) => {
              const from = constellation.slots[a]
              const to = constellation.slots[b]
              if (!from || !to) return null
              return (
                <line
                  key={`${id}-${a}-${b}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="rgba(201, 162, 74, 0.38)"
                  strokeWidth="0.18"
                />
              )
            })
          })}
        </svg>

        {BUCKET_CATEGORY_IDS.map((id) => {
          const constellation = BUCKET_CONSTELLATIONS[id]
          return (
            <span
              key={id}
              className={styles.constellationLabel}
              style={{
                left: `${constellation.labelAt.x}%`,
                top: `${constellation.labelAt.y}%`,
              }}
            >
              {constellation.label}
            </span>
          )
        })}

        {placed.map(({ wish, pos }) => (
          <button
            key={wish.id}
            type="button"
            className={styles.star}
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            onClick={() => openStar(wish)}
            aria-label={`${wish.title} 소원 열기`}
          >
            <span className={styles.starOrb}>{wish.icon}</span>
            <span className={styles.starTitle}>{wish.title}</span>
          </button>
        ))}
      </section>

      <JeyaScene />

      {openWish ? (
        <div
          className={styles.overlay}
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeModal()
          }}
        >
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bucket-wish-title"
          >
            <div className={styles.modalBar}>
              <div className={styles.modalMeta}>
                <p className={styles.modalCategory}>
                  {BUCKET_CONSTELLATIONS[openWish.category].label} ·{' '}
                  {BUCKET_CONSTELLATIONS[openWish.category].shape}
                </p>
                <h2 className={styles.modalTitle} id="bucket-wish-title">
                  {openWish.icon} {openWish.title}
                </h2>
              </div>
              <div className={styles.modalActions}>
                {canEdit && !editing ? (
                  <button
                    type="button"
                    className={styles.btnGhost}
                    onClick={() => {
                      setDraft(openWish.markdown)
                      setEditing(true)
                    }}
                  >
                    고치기
                  </button>
                ) : null}
                {editing ? (
                  <>
                    <button
                      type="button"
                      className={styles.btnGhost}
                      onClick={() => {
                        setEditing(false)
                        setError('')
                      }}
                    >
                      취소
                    </button>
                    <button
                      type="button"
                      className={styles.btnPrimary}
                      onClick={saveWish}
                      disabled={saving}
                    >
                      {saving ? '저장 중' : '저장'}
                    </button>
                  </>
                ) : null}
                <button
                  type="button"
                  className={styles.btnIcon}
                  onClick={closeModal}
                  aria-label="닫기"
                >
                  ×
                </button>
              </div>
            </div>
            <div className={styles.modalBody}>
              {editing ? (
                <>
                  <textarea
                    className={styles.editor}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    aria-label="소원 마크다운"
                  />
                  {error ? <p className={styles.error}>{error}</p> : null}
                </>
              ) : (
                <div className={`article-body article-format-default ${styles.body}`}>
                  {renderArticleBody(openWish.markdown, { format: 'default' })}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
