import styles from './bucket-2027.module.css'

const W = 320
const H = 56

type Rect = { x: number; y: number; w: number; h: number; fill: string }

function rect(x: number, y: number, w: number, h: number, fill: string): Rect {
  return { x, y, w, h, fill }
}

function buildScene(): Rect[] {
  const out: Rect[] = []
  const add = (x: number, y: number, w: number, h: number, fill: string) => {
    out.push(rect(x, y, w, h, fill))
  }

  add(0, 0, W, H, '#070b1c')
  for (let y = 30; y < H; y++) {
    const t = (y - 30) / (H - 30)
    const r = Math.round(88 + t * 128)
    const g = Math.round(16 + t * 30)
    const b = Math.round(34 + t * 12)
    add(0, y, W, 1, `rgb(${r},${g},${b})`)
  }
  add(0, 48, W, 8, '#1a0c12')
  add(0, 52, W, 4, '#12080c')

  add(36, 8, 12, 12, '#f3e2b0')
  add(38, 6, 8, 2, '#f3e2b0')
  add(38, 20, 8, 2, '#f3e2b0')
  add(34, 10, 2, 8, '#f3e2b0')
  add(48, 10, 2, 8, '#f3e2b0')
  add(40, 10, 4, 3, '#fff6d8')

  const sparks: Array<[number, number]> = [
    [12, 5],
    [68, 8],
    [92, 4],
    [230, 6],
    [268, 9],
    [292, 4],
    [248, 12],
    [180, 5],
  ]
  for (const [x, y] of sparks) add(x, y, 1, 1, '#d7def8')

  const wall = '#2a2430'
  const wallLite = '#3a3340'
  for (let i = 0; i < 6; i++) {
    add(8 + i * 8, 42 - i * 2, 10, 10 + i * 2, wall)
    add(8 + i * 8, 42 - i * 2, 10, 1, wallLite)
    add(302 - i * 8, 42 - i * 2, 10, 10 + i * 2, wall)
    add(302 - i * 8, 42 - i * 2, 10, 1, wallLite)
  }

  const cx = 160

  add(cx - 52, 18, 104, 4, '#0a0a10')
  add(cx - 46, 14, 92, 4, '#101018')
  add(cx - 38, 11, 76, 3, '#14141c')
  add(cx - 26, 8, 52, 3, '#1a1a24')
  add(cx - 10, 6, 20, 2, '#c9a24a')
  add(cx - 56, 21, 6, 2, '#0a0a10')
  add(cx + 50, 21, 6, 2, '#0a0a10')
  add(cx - 50, 22, 100, 1, '#c9a24a')

  for (const x of [cx - 36, cx - 14, cx + 10, cx + 32]) {
    add(x, 23, 4, 22, '#6b1d22')
    add(x, 23, 1, 22, '#8a2a30')
    add(x - 1, 44, 6, 2, '#3a2418')
  }

  add(cx - 16, 23, 32, 2, '#3b2418')
  add(cx - 1, 25, 2, 3, '#c9a24a')

  add(cx - 9, 28, 18, 2, '#e0b84e')
  add(cx - 11, 30, 22, 12, '#d4a43a')
  add(cx - 9, 42, 18, 2, '#b8862a')
  add(cx - 8, 32, 4, 8, '#f0d27a')
  add(cx + 5, 33, 3, 7, '#8a6420')
  add(cx - 11, 41, 22, 1, '#f3de8a')
  add(cx - 1, 44, 2, 3, '#6a4a18')
  add(cx - 3, 47, 6, 1, '#c9a24a')

  add(cx - 44, 46, 88, 3, '#2a1a16')
  add(cx - 48, 49, 96, 2, '#1c1210')

  return out
}

const SCENE = buildScene()

export default function JeyaScene() {
  return (
    <div className={styles.scene}>
      <svg
        className={styles.sceneCanvas}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
        aria-hidden
        shapeRendering="crispEdges"
      >
        {SCENE.map((item, index) => (
          <rect
            key={index}
            x={item.x}
            y={item.y}
            width={item.w}
            height={item.h}
            fill={item.fill}
          />
        ))}
      </svg>
      <p className={styles.sceneCaption}>제야의 종 · 보신각</p>
    </div>
  )
}
