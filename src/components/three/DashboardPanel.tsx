import { useFrame, type ThreeElements } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

export type PanelKind = 'pipeline' | 'capacity' | 'throughput' | 'tasks'

const W = 640
const H = 400
const BONE = 'rgba(236,231,223,0.92)'
const MUTED = 'rgba(163,168,180,0.8)'
const WINE = '#c25b6a'
const BRASS = '#c4ac84'
const FONT = "'Geist Variable', ui-sans-serif, system-ui, sans-serif"

const titles: Record<PanelKind, string> = {
  pipeline: 'Client pipeline',
  capacity: 'Team capacity',
  throughput: 'Weekly throughput',
  tasks: 'Workflow queue',
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

function frame(ctx: CanvasRenderingContext2D, kind: PanelKind) {
  ctx.clearRect(0, 0, W, H)
  const bg = ctx.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, 'rgba(26,37,64,0.82)')
  bg.addColorStop(1, 'rgba(11,16,32,0.82)')
  roundRect(ctx, 4, 4, W - 8, H - 8, 28)
  ctx.fillStyle = bg
  ctx.fill()
  ctx.lineWidth = 2
  ctx.strokeStyle = 'rgba(236,231,223,0.16)'
  ctx.stroke()

  ctx.fillStyle = BONE
  ctx.font = `500 26px ${FONT}`
  ctx.fillText(titles[kind], 36, 58)
  ctx.font = `500 15px ${FONT}`
  ctx.fillStyle = BRASS
  const label = 'DEMO DATA'
  ctx.fillText(label, W - 36 - ctx.measureText(label).width, 56)
  ctx.fillStyle = 'rgba(236,231,223,0.08)'
  ctx.fillRect(36, 80, W - 72, 2)
}

function draw(ctx: CanvasRenderingContext2D, kind: PanelKind, t: number) {
  frame(ctx, kind)
  ctx.font = `400 16px ${FONT}`

  if (kind === 'pipeline') {
    const stages = ['Enquiry', 'Qualified', 'Proposal', 'Signed']
    stages.forEach((stage, i) => {
      const y = 116 + i * 66
      const value = (0.92 - i * 0.2) * (0.94 + Math.sin(t * 0.9 + i) * 0.05)
      ctx.fillStyle = MUTED
      ctx.fillText(stage, 36, y + 22)
      roundRect(ctx, 170, y + 4, W - 206, 26, 13)
      ctx.fillStyle = 'rgba(236,231,223,0.06)'
      ctx.fill()
      roundRect(ctx, 170, y + 4, (W - 206) * value, 26, 13)
      ctx.fillStyle = i === stages.length - 1 ? WINE : `rgba(196,172,132,${0.85 - i * 0.15})`
      ctx.fill()
    })
  }

  if (kind === 'capacity') {
    const value = 0.72 + Math.sin(t * 0.7) * 0.06
    const cx = 190
    const cy = 238
    ctx.lineCap = 'round'
    ctx.lineWidth = 22
    ctx.strokeStyle = 'rgba(236,231,223,0.08)'
    ctx.beginPath()
    ctx.arc(cx, cy, 100, 0, Math.PI * 2)
    ctx.stroke()
    ctx.strokeStyle = WINE
    ctx.beginPath()
    ctx.arc(cx, cy, 100, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * value)
    ctx.stroke()
    ctx.fillStyle = BONE
    ctx.font = `500 46px ${FONT}`
    const pct = `${Math.round(value * 100)}%`
    ctx.fillText(pct, cx - ctx.measureText(pct).width / 2, cy + 16)
    ;['Delivery', 'Admin', 'Available'].forEach((label, i) => {
      const y = 170 + i * 56
      ctx.fillStyle = [WINE, BRASS, 'rgba(236,231,223,0.3)'][i]
      roundRect(ctx, 360, y, 14, 14, 4)
      ctx.fill()
      ctx.fillStyle = MUTED
      ctx.font = `400 17px ${FONT}`
      ctx.fillText(label, 388, y + 13)
    })
  }

  if (kind === 'throughput') {
    const bars = 8
    const base = 340
    for (let i = 0; i < bars; i++) {
      const h = 60 + (Math.sin(t * 1.1 + i * 0.8) * 0.5 + 0.5) * 150
      const x = 44 + i * 70
      const grad = ctx.createLinearGradient(0, base - h, 0, base)
      grad.addColorStop(0, i === bars - 1 ? WINE : BRASS)
      grad.addColorStop(1, 'rgba(196,172,132,0.08)')
      roundRect(ctx, x, base - h, 40, h, 8)
      ctx.fillStyle = grad
      ctx.fill()
    }
    ctx.strokeStyle = 'rgba(236,231,223,0.5)'
    ctx.lineWidth = 3
    ctx.beginPath()
    for (let i = 0; i <= 60; i++) {
      const x = 36 + (i / 60) * (W - 72)
      const y = 150 + Math.sin(i * 0.22 + t * 1.4) * 24
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()
  }

  if (kind === 'tasks') {
    const rows = ['Intake form received', 'Owner assigned', 'Kick-off scheduled', 'Client portal ready']
    const active = Math.floor(t * 0.6) % rows.length
    rows.forEach((row, i) => {
      const y = 104 + i * 70
      const done = i < active
      const current = i === active
      roundRect(ctx, 36, y, W - 72, 54, 14)
      ctx.fillStyle = current ? 'rgba(194,91,106,0.2)' : 'rgba(236,231,223,0.04)'
      ctx.fill()
      ctx.beginPath()
      ctx.arc(66, y + 27, 9, 0, Math.PI * 2)
      ctx.fillStyle = done ? BRASS : current ? WINE : 'rgba(236,231,223,0.2)'
      ctx.fill()
      ctx.fillStyle = done ? MUTED : BONE
      ctx.font = `400 19px ${FONT}`
      ctx.fillText(row, 92, y + 34)
    })
  }
}

type DashboardPanelProps = ThreeElements['group'] & { kind: PanelKind; animate: boolean; width?: number }

export function DashboardPanel({ kind, animate, width = 1.6, ...props }: DashboardPanelProps) {
  const group = useRef<THREE.Group>(null)
  const last = useRef(-1)
  const { canvas, texture } = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 4
    return { canvas, texture }
  }, [])

  useEffect(() => () => texture.dispose(), [texture])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (group.current && animate) group.current.position.y = (props.position as number[] | undefined)?.[1] ?? 0
    if (!animate && last.current >= 0) return
    if (t - last.current < 0.1) return
    last.current = t
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    draw(ctx, kind, animate ? t : 2)
    texture.needsUpdate = true
  })

  return (
    <group ref={group} {...props}>
      <mesh>
        <planeGeometry args={[width, width * (H / W)]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
