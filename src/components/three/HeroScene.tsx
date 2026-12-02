import { Environment, Float, Lightformer } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { DashboardPanel } from './DashboardPanel'
import { Robot } from './Robot'
import { WorkflowNetwork } from './WorkflowNetwork'

function Rig({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const { viewport, size } = useThree()
  const compact = size.width < 1024

  useFrame(({ pointer }, delta) => {
    if (!group.current || !animate) return
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.06, 2, delta)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.03, 2, delta)
  })

  const robotX = compact ? viewport.width * 0.18 : viewport.width * 0.33
  const robotY = compact ? -viewport.height * 0.5 + 0.2 : -2.15
  const robotScale = compact ? 0.95 : 1.25

  return (
    <group ref={group}>
      <WorkflowNetwork animate={animate} position={[compact ? 0 : -1.2, compact ? 0.6 : 0.2, -1]} scale={compact ? 0.7 : 1} />

      <Robot animate={animate} position={[robotX, robotY, -0.6]} rotation={[0, -0.35, 0]} scale={robotScale} />

      <Float enabled={animate} speed={1.4} rotationIntensity={0.15} floatIntensity={0.35}>
        <DashboardPanel
          kind="tasks"
          animate={animate}
          position={[robotX - (compact ? 1.5 : 2.05), compact ? robotY + 1.9 : 0.15, 0.2]}
          rotation={[0, 0.38, 0]}
          width={compact ? 1.25 : 1.55}
        />
      </Float>
      {!compact ? (
        <>
          <Float enabled={animate} speed={1.1} rotationIntensity={0.12} floatIntensity={0.3}>
            <DashboardPanel kind="capacity" animate={animate} position={[robotX + 1.55, 1.55, -1.1]} rotation={[0, -0.4, 0]} width={1.3} />
          </Float>
          <Float enabled={animate} speed={1.2} rotationIntensity={0.1} floatIntensity={0.4}>
            <DashboardPanel kind="pipeline" animate={animate} position={[robotX - 1.1, 2.05, -1.7]} rotation={[0, 0.2, 0]} width={1.3} />
          </Float>
          <Float enabled={animate} speed={0.9} rotationIntensity={0.1} floatIntensity={0.3}>
            <DashboardPanel kind="throughput" animate={animate} position={[robotX + 1.7, -0.75, -0.4]} rotation={[0, -0.5, 0]} width={1.2} />
          </Float>
        </>
      ) : null}
    </group>
  )
}

export default function HeroScene({ animate }: { animate: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.4, 6], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={animate ? 'always' : 'demand'}
      aria-hidden="true"
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[-4, 5, 4]} intensity={1.6} color="#fff3e4" />
      <pointLight position={[4, 2, -3]} intensity={18} color="#c25b6a" distance={12} />
      <pointLight position={[-3, -1, 2]} intensity={6} color="#4a6aa8" distance={10} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, 2]} scale={[8, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.4} position={[-5, 1, 1]} scale={[2, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={2.5} color="#c25b6a" position={[5, 0, -2]} scale={[2, 6, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={1} color="#c4ac84" position={[0, 0, -6]} scale={4} />
      </Environment>
      <Rig animate={animate} />
    </Canvas>
  )
}
