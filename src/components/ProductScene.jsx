import { OrbitControls, PerspectiveCamera, Preload } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import * as THREE from 'three'
import { PostEffects } from './PostEffects.jsx'
import { StudioEnvironment } from './StudioEnvironment.jsx'
import { RingModel } from './RingModel.jsx'
import { StudioLighting } from './StudioLighting.jsx'

export function ProductScene({ ringColorHex }) {
  return (
    <Canvas
      className="product-canvas"
      dpr={[1, 2]}
      shadows
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.16
      }}
    >
      <color attach="background" args={['#f4f1eb']} />
      <PerspectiveCamera makeDefault position={[0.08, 0.34, 4.45]} fov={31} />
      <StudioLighting />

      <Suspense fallback={<mesh scale={0.55}><torusGeometry args={[1, 0.16, 32, 96]} /><meshBasicMaterial color="#d59a5f" /></mesh>}>
        <StudioEnvironment />
        <RingModel ringColorHex={ringColorHex} />
        <PostEffects />
        <Preload all />
      </Suspense>

      <OrbitControls
        autoRotate
        autoRotateSpeed={0.36}
        enableDamping
        enablePan={false}
        target={[0, 0, 0]}
        maxDistance={6.2}
        minDistance={3.35}
        minPolarAngle={0}
        maxPolarAngle={Math.PI}
        minAzimuthAngle={-Math.PI}
        maxAzimuthAngle={Math.PI}
      />
    </Canvas>
  )
}
