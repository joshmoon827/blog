import styles from './bucket-2027.module.css'

const W = 512
const H = 80

type Rect = { x: number; y: number; w: number; h: number; fill: string }

function buildScene(): Rect[] {
  const out: Rect[] = []
  const add = (x: number, y: number, w: number, h: number, fill: string) => {
    out.push({ x, y, w, h, fill })
  }

  add(0, 0, W, H, '#070b1c')
  for (let y = 22; y < H; y++) {
    const t = (y - 22) / (H - 22)
    const r = Math.round(64 + t * 160)
    const g = Math.round(10 + t * 24)
    const b = Math.round(26 + t * 10)
    add(0, y, W, 1, `rgb(${r},${g},${b})`)
  }
  add(0, 72, W, 8, '#14080c')

  add(42, 6, 16, 16, '#f3e2b0')
  add(45, 4, 10, 2, '#f3e2b0')
  add(45, 22, 10, 2, '#f3e2b0')
  add(40, 9, 2, 10, '#f3e2b0')
  add(58, 9, 2, 10, '#f3e2b0')
  add(47, 9, 5, 4, '#fff6d8')

  for (const [x, y] of [
    [16, 5],
    [88, 8],
    [128, 4],
    [368, 6],
    [418, 9],
    [472, 4],
    [494, 8],
    [310, 3],
    [196, 6],
  ] as Array<[number, number]>) {
    add(x, y, 2, 2, '#d7def8')
  }

  const wall = '#241e28'
  const wallLite = '#3a3340'
  for (let i = 0; i < 8; i++) {
    add(4 + i * 12, 58 - i * 3, 14, 18 + i * 3, wall)
    add(4 + i * 12, 58 - i * 3, 14, 2, wallLite)
    add(494 - i * 12, 58 - i * 3, 14, 18 + i * 3, wall)
    add(494 - i * 12, 58 - i * 3, 14, 2, wallLite)
  }

  const cx = 256

  add(cx - 136, 20, 272, 8, '#09090f')
  add(cx - 122, 13, 244, 7, '#101018')
  add(cx - 102, 8, 204, 5, '#16161f')
  add(cx - 74, 4, 148, 4, '#1c1c26')
  add(cx - 38, 2, 76, 3, '#c9a24a')
  add(cx - 12, 0, 24, 2, '#f0d27a')
  add(cx - 144, 27, 14, 4, '#09090f')
  add(cx + 130, 27, 14, 4, '#09090f')
  add(cx - 132, 28, 264, 2, '#c9a24a')

  add(cx - 114, 30, 228, 4, '#6b1d22')
  add(cx - 114, 30, 228, 1, '#c9a24a')
  for (let x = cx - 108; x <= cx + 104; x += 10) {
    add(x, 34, 2, 6, '#8a2a30')
  }
  add(cx - 114, 40, 228, 2, '#3b2418')

  for (const x of [cx - 90, cx - 34, cx + 24, cx + 80]) {
    add(x, 42, 10, 30, '#7a2228')
    add(x, 42, 3, 30, '#a33a40')
    add(x - 2, 71, 14, 3, '#3a2418')
  }

  add(cx - 44, 42, 88, 3, '#3b2418')
  add(cx - 5, 45, 10, 3, '#c9a24a')

  add(cx - 10, 48, 20, 3, '#e0b84e')
  add(cx - 16, 51, 32, 3, '#d4a43a')
  add(cx - 22, 54, 44, 3, '#d4a43a')
  add(cx - 28, 57, 56, 4, '#d4a43a')
  add(cx - 30, 61, 60, 7, '#d4a43a')
  add(cx - 34, 68, 68, 4, '#b8862a')
  add(cx - 32, 72, 64, 2, '#f3de8a')
  add(cx - 24, 55, 8, 13, '#f0d27a')
  add(cx + 16, 59, 8, 10, '#8a6420')
  add(cx - 30, 64, 60, 2, '#c9a24a')
  add(cx - 4, 74, 8, 3, '#6a4a18')
  add(cx - 7, 77, 14, 2, '#c9a24a')

  add(cx - 118, 75, 236, 3, '#2a1a16')
  add(cx - 126, 78, 252, 2, '#1c1210')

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
