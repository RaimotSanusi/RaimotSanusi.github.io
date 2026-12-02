import { useFrame, type ThreeElements } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

type RobotProps = ThreeElements['group'] & { animate: boolean }

function useMaterials() {
  return useMemo(
    () => ({
      ceramic: new THREE.MeshPhysicalMaterial({
        color: '#d9d5cd',
        roughness: 0.3,
        metalness: 0.12,
        clearcoat: 0.7,
        clearcoatRoughness: 0.22,
      }),
      graphite: new THREE.MeshStandardMaterial({ color: '#1a1e28', roughness: 0.32, metalness: 0.92 }),
      chrome: new THREE.MeshStandardMaterial({ color: '#a7acb6', roughness: 0.16, metalness: 1 }),
      visor: new THREE.MeshPhysicalMaterial({
        color: '#05060a',
        roughness: 0.06,
        metalness: 0.7,
        clearcoat: 1,
        side: THREE.DoubleSide,
      }),
      glow: new THREE.MeshBasicMaterial({ color: '#ff6b80', toneMapped: false }),
      softGlow: new THREE.MeshBasicMaterial({ color: '#c25b6a', toneMapped: false, transparent: true, opacity: 0.55 }),
    }),
    [],
  )
}

function useTorsoGeometry() {
  return useMemo(() => {
    const profile = [
      [0.0, 1.02],
      [0.2, 1.0],
      [0.46, 0.94],
      [0.6, 0.78],
      [0.63, 0.55],
      [0.58, 0.25],
      [0.47, -0.05],
      [0.38, -0.28],
      [0.3, -0.38],
      [0.0, -0.4],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    const geometry = new THREE.LatheGeometry(profile, 64)
    geometry.computeVertexNormals()
    return geometry
  }, [])
}

type ArmProps = { side: 1 | -1; materials: ReturnType<typeof useMaterials>; reach?: boolean; animate: boolean }

function Arm({ side, materials, reach = false, animate }: ArmProps) {
  const shoulder = useRef<THREE.Group>(null)
  const elbow = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (!shoulder.current || !elbow.current) return
    const t = animate ? clock.getElapsedTime() : 0
    if (reach) {
      shoulder.current.rotation.x = -1.05 + Math.sin(t * 0.8) * 0.05
      shoulder.current.rotation.z = side * 0.32
      elbow.current.rotation.x = -0.75 + Math.sin(t * 0.8 + 0.6) * 0.06
    } else {
      shoulder.current.rotation.x = -0.12 + Math.sin(t * 0.6) * 0.02
      shoulder.current.rotation.z = side * 0.14
      elbow.current.rotation.x = -0.35
    }
  })

  return (
    <group position={[side * 0.66, 0.82, 0]}>
      <mesh material={materials.graphite}>
        <sphereGeometry args={[0.19, 32, 32]} />
      </mesh>
      <mesh material={materials.ceramic} position={[side * 0.04, 0.05, 0]} rotation={[0, 0, side * -0.5]}>
        <sphereGeometry args={[0.24, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <group ref={shoulder}>
        <mesh material={materials.ceramic} position={[0, -0.38, 0]}>
          <capsuleGeometry args={[0.105, 0.42, 8, 24]} />
        </mesh>
        <mesh material={materials.chrome} position={[0, -0.12, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.03, 32]} />
        </mesh>
        <group ref={elbow} position={[0, -0.74, 0]}>
          <mesh material={materials.graphite}>
            <sphereGeometry args={[0.1, 24, 24]} />
          </mesh>
          <mesh material={materials.ceramic} position={[0, -0.32, 0]}>
            <capsuleGeometry args={[0.088, 0.4, 8, 24]} />
          </mesh>
          <mesh material={materials.softGlow} position={[0, -0.32, 0.085]}>
            <boxGeometry args={[0.012, 0.24, 0.01]} />
          </mesh>
          <group position={[0, -0.66, 0]}>
            <mesh material={materials.graphite}>
              <sphereGeometry args={[0.065, 16, 16]} />
            </mesh>
            <mesh material={materials.graphite} position={[0, -0.1, 0]}>
              <boxGeometry args={[0.15, 0.15, 0.06]} />
            </mesh>
            {[-0.052, -0.018, 0.018, 0.052].map((x, index) => (
              <mesh key={x} material={materials.chrome} position={[x, -0.23 + Math.abs(index - 1.5) * 0.015, 0.008]} rotation={[0.25, 0, 0]}>
                <capsuleGeometry args={[0.014, 0.1, 4, 8]} />
              </mesh>
            ))}
          </group>
        </group>
      </group>
    </group>
  )
}

export function Robot({ animate, ...props }: RobotProps) {
  const materials = useMaterials()
  const torsoGeometry = useTorsoGeometry()
  const root = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  const scan = useRef<THREE.Mesh>(null)

  useFrame(({ clock, pointer }, delta) => {
    const t = animate ? clock.getElapsedTime() : 0
    if (root.current) root.current.position.y = Math.sin(t * 0.9) * 0.025
    if (head.current) {
      const targetY = animate ? pointer.x * 0.35 + 0.15 : 0.2
      const targetX = animate ? -pointer.y * 0.12 + 0.06 : 0.06
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, targetY, 3, delta)
      head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, targetX, 3, delta)
    }
    if (core.current) {
      const pulse = 0.85 + Math.sin(t * 2.2) * 0.15
      core.current.scale.setScalar(pulse)
    }
    if (scan.current) scan.current.rotation.y = -0.97 + Math.sin(t * 1.4) * 0.35
  })

  return (
    <group {...props}>
      <group ref={root}>
        <mesh geometry={torsoGeometry} material={materials.ceramic} scale={[1, 1, 0.62]} />
        <mesh material={materials.graphite} position={[0, 0.3, 0.37]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[0.012, 0.95, 0.02]} />
        </mesh>
        <group position={[0, 0.56, 0.385]}>
          <mesh material={materials.chrome} rotation={[0, 0, 0]}>
            <torusGeometry args={[0.075, 0.012, 16, 48]} />
          </mesh>
          <mesh ref={core} material={materials.glow}>
            <circleGeometry args={[0.045, 32]} />
          </mesh>
          <pointLight color="#ff5a72" intensity={0.6} distance={1.4} />
        </group>
        {[-0.45, -0.58, -0.71].map((y, index) => (
          <mesh key={y} material={materials.graphite} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.7, 1]}>
            <torusGeometry args={[0.27 - index * 0.025, 0.05, 16, 48]} />
          </mesh>
        ))}

        <group position={[0, 1.02, 0]}>
          {[0, 0.09, 0.18].map((y) => (
            <mesh key={y} material={materials.graphite} position={[0, y, 0]}>
              <cylinderGeometry args={[0.1, 0.12, 0.07, 32]} />
            </mesh>
          ))}
          <mesh material={materials.chrome} position={[0, 0.13, 0]}>
            <cylinderGeometry args={[0.075, 0.075, 0.26, 24]} />
          </mesh>
        </group>

        <group ref={head} position={[0, 1.62, 0]}>
          <group scale={[0.88, 1.08, 0.98]}>
            <mesh material={materials.ceramic}>
              <sphereGeometry args={[0.42, 64, 64]} />
            </mesh>
            <mesh material={materials.visor}>
              <sphereGeometry args={[0.428, 64, 32, Math.PI / 2 - 0.95, 1.9, 1.05, 0.85]} />
            </mesh>
            <mesh ref={scan} material={materials.glow} rotation={[0, -0.97, 0]} position={[0, 0.02, 0]}>
              <torusGeometry args={[0.432, 0.0055, 8, 64, 1.2]} />
            </mesh>
          </group>
          {[1, -1].map((side) => (
            <group key={side} position={[side * 0.375, 0, -0.02]} rotation={[0, 0, Math.PI / 2]}>
              <mesh material={materials.graphite}>
                <cylinderGeometry args={[0.1, 0.1, 0.06, 32]} />
              </mesh>
              <mesh material={materials.chrome} position={[0, side * 0.032, 0]}>
                <torusGeometry args={[0.065, 0.01, 12, 32]} />
              </mesh>
            </group>
          ))}
        </group>

        <Arm side={-1} materials={materials} reach animate={animate} />
        <Arm side={1} materials={materials} animate={animate} />
      </group>
    </group>
  )
}
