"use client"

import { useId, useMemo } from "react"
import { motion, useTransform, type MotionValue } from "framer-motion"

/* ──────────────────────────────────────────────────────────────────────────
   Isometric "cube dome": a rounded cluster built from many unit cubes whose
   column heights follow a sphere with a small deterministic jitter, so the
   surface reads as stepped, faceted and deliberate (no Math.random → no
   hydration mismatch). Drawn as plain SVG polygons, no WebGL, no packages.
   ────────────────────────────────────────────────────────────────────────── */

const RADIUS = 7
const COS30 = 0.8660254

interface CubeFace {
  d: string
  fill: string
}

interface Column {
  key: string
  faces: CubeFace[]
}

/** Deterministic 0..1 pseudo-random value for a grid cell. */
function cellNoise(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return n - Math.floor(n)
}

/** Isometric projection of a 3D grid point into SVG user units. */
function project(x: number, y: number, z: number): [number, number] {
  return [(x - y) * COS30, (x + y) * 0.5 - z]
}

function poly(points: Array<[number, number, number]>) {
  return (
    points
      .map(([x, y, z], i) => {
        const [px, py] = project(x, y, z)
        return `${i === 0 ? "M" : "L"}${px.toFixed(3)} ${py.toFixed(3)}`
      })
      .join(" ") + " Z"
  )
}

function grey(lightness: number) {
  return `hsl(220 4% ${lightness.toFixed(1)}%)`
}

function buildColumns() {
  const tops = new Map<string, number>()
  const cells: Array<{ x: number; y: number; top: number }> = []

  for (let x = -RADIUS; x <= RADIUS; x++) {
    for (let y = -RADIUS; y <= RADIUS; y++) {
      const r2 = x * x + y * y
      if (r2 > RADIUS * RADIUS + 1) continue
      const dome = Math.sqrt(RADIUS * RADIUS + 1 - r2)
      const top = Math.max(1, Math.round(dome + (cellNoise(x, y) - 0.5) * 1.7))
      tops.set(`${x}:${y}`, top)
      cells.push({ x, y, top })
    }
  }

  const topAt = (x: number, y: number) => tops.get(`${x}:${y}`) ?? 0

  // Painter's algorithm for this projection: nearer columns have larger x + y.
  cells.sort((a, b) => a.x + a.y - (b.x + b.y) || a.x - b.x)

  const columns: Column[] = cells.map(({ x, y, top }) => {
    // Light falls from the upper-left of the screen; the dome is lit more on its upper-left.
    const [sx, sy] = project(x, y, top)
    const tone = Math.min(1, Math.max(0, 0.5 - sx * 0.04 - sy * 0.035 + (cellNoise(y, x) - 0.5) * 0.2))

    const faces: CubeFace[] = []
    // Solid column from the ground up, but only faces that can actually be seen are emitted.
    for (let z = 0; z < top; z++) {
      const depthShade = 1 - (top - 1 - z) * 0.035
      if (topAt(x, y + 1) <= z) {
        faces.push({
          // +y face (left on screen)
          d: poly([
            [x, y + 1, z],
            [x + 1, y + 1, z],
            [x + 1, y + 1, z + 1],
            [x, y + 1, z + 1],
          ]),
          fill: grey((56 + tone * 16) * depthShade),
        })
      }
      if (topAt(x + 1, y) <= z) {
        faces.push({
          // +x face (right on screen)
          d: poly([
            [x + 1, y, z],
            [x + 1, y + 1, z],
            [x + 1, y + 1, z + 1],
            [x + 1, y, z + 1],
          ]),
          fill: grey((34 + tone * 16) * depthShade),
        })
      }
      if (z === top - 1) {
        faces.push({
          // top face
          d: poly([
            [x, y, z + 1],
            [x + 1, y, z + 1],
            [x + 1, y + 1, z + 1],
            [x, y + 1, z + 1],
          ]),
          fill: grey(74 + tone * 16),
        })
      }
    }
    return { key: `${x}:${y}`, faces }
  })

  // ViewBox from the actual projected extent.
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (const { x, y, top } of cells) {
    for (const z of [0, top]) {
      for (const [dx, dy] of [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ]) {
        const [px, py] = project(x + dx, y + dy, z)
        minX = Math.min(minX, px)
        maxX = Math.max(maxX, px)
        minY = Math.min(minY, py)
        maxY = Math.max(maxY, py)
      }
    }
  }
  const pad = 0.6
  return {
    columns,
    viewBox: `${(minX - pad).toFixed(2)} ${(minY - pad).toFixed(2)} ${(maxX - minX + pad * 2).toFixed(2)} ${(maxY - minY + pad * 2).toFixed(2)}`,
  }
}

const GEOMETRY = buildColumns()

function Faces({ faces }: { faces: CubeFace[] }) {
  return (
    <>
      {faces.map((face, i) => (
        <path
          key={i}
          d={face.d}
          fill={face.fill}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth={0.03}
          strokeLinejoin="round"
        />
      ))}
    </>
  )
}

interface AnimatedColumnProps {
  column: Column
  index: number
  total: number
  progress: MotionValue<number>
}

/** A column that rises and fades in at its own point along the scroll progress (reversible). */
function AnimatedColumn({ column, index, total, progress }: AnimatedColumnProps) {
  const start = (index / total) * 0.6
  const end = start + 0.4
  const y = useTransform(progress, [start, end], [2.4, 0])
  const opacity = useTransform(progress, [start, start + 0.14], [0, 1])
  return (
    <motion.g style={{ y, opacity }}>
      <Faces faces={column.faces} />
    </motion.g>
  )
}

interface CubeClusterProps {
  /** Scroll progress 0 → 1 driving the assembly. Pass null for a static, fully assembled cluster. */
  progress: MotionValue<number> | null
  className?: string
  /** Slow band of light passing across the cube faces. */
  sheen?: boolean
}

export function CubeCluster({ progress, className, sheen = false }: CubeClusterProps) {
  const { columns, viewBox } = useMemo(() => GEOMETRY, [])

  const id = useId().replace(/:/g, "")
  const [minX, minY, width, height] = viewBox.split(" ").map(Number)

  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label="Isometric cluster of stacked cubes forming a dome"
      className={className}
      preserveAspectRatio="xMidYMax meet"
    >
      <g id={`${id}-cubes`}>
      {columns.map((column, i) =>
        progress ? (
          <AnimatedColumn key={column.key} column={column} index={i} total={columns.length} progress={progress} />
        ) : (
          <g key={column.key}>
            <Faces faces={column.faces} />
          </g>
        )
      )}
      </g>
      {sheen && (
        <g className="cx-ambient" aria-hidden="true" style={{ pointerEvents: "none" }}>
          <defs>
            <linearGradient id={`${id}-light`} x1="0" y1="0" x2="1" y2="0.35">
              <stop offset="0.3" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.28" />
              <stop offset="0.7" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            {/* Alpha mask: the light only ever falls on the cubes, not the panel behind. */}
            <mask id={`${id}-mask`} style={{ maskType: "alpha" }}>
              <use href={`#${id}-cubes`} />
            </mask>
          </defs>
          <g mask={`url(#${id}-mask)`}>
            <motion.rect
              x={minX}
              y={minY}
              width={width}
              height={height}
              fill={`url(#${id}-light)`}
              initial={{ x: -width }}
              animate={{ x: width }}
              transition={{ duration: 5, ease: "easeInOut", repeat: Infinity, repeatDelay: 3 }}
            />
          </g>
        </g>
      )}
    </svg>
  )
}