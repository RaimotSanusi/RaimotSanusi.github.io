import { Line } from '@react-three/drei'
import { useFrame, type ThreeElements } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

type WorkflowNetworkProps = ThreeElements['group'] & { animate: boolean }

const NODES: [number, number, number][] = [
  [-3.2, 1.1, -1.2],
  [-2.1, 1.9, -0.8],
  [-1.6, 0.4, -1.6],
  [-0.4, 1.4, -1.0],
  [0.3, -0.3, -1.8],
  [1.1, 2.1, -1.4],
  [1.7, 0.7, -1.0],
  [2.9, 1.6, -1.6],
  [3.4, -0.2, -1.2],
]

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [3, 5],
  [3, 6],
  [4, 6],
  [5, 7],
  [6, 7],
  [6, 8],
  [7, 8],
]

export function WorkflowNetwork({ animate, ...props }: WorkflowNetworkProps) {
  const curves = useMemo(
    () =>
      EDGES.map(([a, b]) => {
        const start = new THREE.Vector3(...NODES[a])
        const end = new THREE.Vector3(...NODES[b])
        const mid = start.clone().lerp(end, 0.5).add(new THREE.Vector3(0, 0.35, 0.2))
        return new THREE.QuadraticBezierCurve3(start, mid, end)
      }),
    [],
  )
  const points = useMemo(() => curves.map((curve) => curve.getPoints(32)), [curves])
  const pulses = useRef<(THREE.Mesh | null)[]>([])
  const nodes = useRef<(THREE.Mesh | null)[]>([])

  useFrame(({ clock }) => {
    const t = animate ? clock.getElapsedTime() : 0.4
    curves.forEach((curve, index) => {
      const pulse = pulses.current[index]
      if (!pulse) return
      const progress = (t * 0.22 + index * 0.37) % 1
      pulse.position.copy(curve.getPoint(progress))
      const fade = Math.sin(progress * Math.PI)
      pulse.scale.setScalar(0.6 + fade * 0.6)
      ;(pulse.material as THREE.MeshBasicMaterial).opacity = fade
    })
    nodes.current.forEach((node, index) => {
      if (node) node.scale.setScalar(1 + Math.sin(t * 1.5 + index) * 0.12)
    })
  })

  return (
    <group {...props}>
      {points.map((linePoints, index) => (
        <Line
          key={index}
          points={linePoints}
          color={index % 3 === 0 ? '#c25b6a' : '#c4ac84'}
          lineWidth={1}
          transparent
          opacity={0.28}
          dashed={index % 2 === 0}
          dashSize={0.08}
          gapSize={0.06}
        />
      ))}
      {curves.map((_, index) => (
        <mesh key={index} ref={(mesh) => void (pulses.current[index] = mesh)}>
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshBasicMaterial color="#ffb3be" transparent toneMapped={false} />
        </mesh>
      ))}
      {NODES.map((position, index) => (
        <group key={index} position={position}>
          <mesh ref={(mesh) => void (nodes.current[index] = mesh)}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshBasicMaterial color={index % 4 === 0 ? '#ff6b80' : '#e4cfa6'} toneMapped={false} />
          </mesh>
          <mesh>
            <ringGeometry args={[0.08, 0.09, 32]} />
            <meshBasicMaterial color="#ece7df" transparent opacity={0.25} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
