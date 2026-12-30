import styles from './bucket-2027.module.css'

const W = 160
const H = 72

type Rect = { x: number; y: number; w: number; h: number; fill: string }

function buildScene(): Rect[] {
  const out: Rect[] = []
  const add = (x: number, y: number, w: number, h: number, fill: string) => {
    out.push({ x, y, w, h, fill })
  }

  add(0, 0, W, H, '#070b1c')
  for (let y = 28; y < H; y++) {
    const t = (y - 28) / (H - 28)
    const r = Math.round(64 + t * 160)
    const g = Math.round(10 + t * 24)
    const b = Math.round(26 + t * 10)
    add(0, y, W, 1, `rgb(${r},${g},${b})`)
  }
  add(0, 64, W, 8, '#14080c')

  add(18, 8, 14, 14, '#f3e2b0')
  add(20, 6, 10, 2, '#f3e2b0')
  add(20, 22, 10, 2, '#f3e2b0')
  add(16, 11, 2, 8, '#f3e2b0')
  add(32, 11, 2, 8, '#f3e2b0')
  add(22, 11, 4, 3, '#fff6d8')

  for (const [x, y] of [
    [8, 5],
    [44, 7],
    [58, 4],
    [112, 6],
    [138, 9],
    [148, 4],
    [96, 5],
  ] as Array<[number, number]>) {
    add(x, y, 1, 1, '#d7def8')
  }

  const wall = '#241e28'
  const wallLite = '#3a3340'
  for (let i = 0; i < 5; i++) {
    add(2 + i * 6, 54 - i * 3, 8, 14 + i * 3, wall)
    add(2 + i * 6, 54 - i * 3, 8, 1, wallLite)
    add(150 - i * 6, 54 - i * 3, 8, 14 + i * 3, wall)
    add(150 - i * 6, 54 - i * 3, 8, 1, wallLite)
  }

  const cx = 80

  add(cx - 46, 20, 92, 5, '#09090f')
  add(cx - 40, 15, 80, 5, '#101018')
  add(cx - 32, 11, 64, 4, '#16161f')
  add(cx - 22, 8, 44, 3, '#1c1c26')
  add(cx - 10, 5, 20, 3, '#c9a24a')
  add(cx - 4, 3, 8, 2, '#f0d27a')
  add(cx - 50, 24, 6, 3, '#09090f')
  add(cx + 44, 24, 6, 3, '#09090f')
  add(cx - 44, 25, 88, 1, '#c9a24a')

  add(cx - 36, 26, 72, 3, '#6b1d22')
  add(cx - 36, 26, 72, 1, '#c9a24a')
  for (let x = cx - 32; x <= cx + 30; x += 6) {
    add(x, 29, 1, 4, '#8a2a30')
  }
  add(cx - 36, 33, 72, 2, '#3b2418')

  for (const x of [cx - 28, cx - 10, cx + 8, cx + 26]) {
    add(x, 35, 4, 28, '#7a2228')
    add(x, 35, 1, 28, '#a33a40')
    add(x - 1, 62, 6, 2, '#3a2418')
  }

  add(cx - 16, 35, 32, 2, '#3b2418')
  add(cx - 2, 37, 4, 3, '#c9a24a')

  add(cx - 5, 40, 10, 2, '#e0b84e')
  add(cx - 8, 42, 16, 3, '#d4a43a')
  add(cx - 11, 45, 22, 3, '#d4a43a')
  add(cx - 13, 48, 26, 6, '#d4a43a')
  add(cx - 15, 54, 30, 3, '#b8862a')
  add(cx - 14, 57, 28, 2, '#f3de8a')
  add(cx - 10, 44, 4, 10, '#f0d27a')
  add(cx + 7, 47, 3, 8, '#8a6420')
  add(cx - 13, 51, 26, 1, '#c9a24a')
  add(cx - 2, 59, 4, 3, '#6a4a18')
  add(cx - 3, 62, 6, 1, '#c9a24a')

  add(cx - 40, 64, 80, 3, '#2a1a16')
  add(cx - 44, 67, 88, 2, '#1c1210')

  return out
}

const SCENE = buildScene()

export default function JeyaScene() {
  return (
    <div className={styles.scene}>
      <svg
        className={styles.sceneCanvas}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax meet"
        aria-hidden
        shapeRendering="crispEdges"
      >
        {SCENE.map((item, index) => (
          <rect
            key={`${item.x}-${item.y}-${item.w}-${item.h}-${index}`}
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
