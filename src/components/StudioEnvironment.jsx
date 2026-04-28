import { Environment, Lightformer } from '@react-three/drei'
import { MathUtils } from 'three'

export function StudioEnvironment() {
  return (
    <Environment background={false} resolution={2048} environmentIntensity={1.28}>
      <color attach="background" args={['#eeeeec']} />

      <Lightformer
        form="rect"
        color="#ffffff"
        intensity={10.8}
        scale={[1.18, 8.4, 1]}
        position={[-3.95, 0.48, 2.52]}
        rotation={[MathUtils.degToRad(3), MathUtils.degToRad(36), MathUtils.degToRad(-4)]}
      />
      <Lightformer
        form="rect"
        color="#f7f7f5"
        intensity={5.1}
        scale={[6.2, 0.88, 1]}
        position={[0.12, 2.54, 2.45]}
        rotation={[MathUtils.degToRad(40), MathUtils.degToRad(-4), MathUtils.degToRad(1)]}
      />
      <Lightformer
        form="rect"
        color="#ffffff"
        intensity={4.3}
        scale={[0.62, 4.2, 1]}
        position={[2.25, 1.08, 2.7]}
        rotation={[MathUtils.degToRad(11), MathUtils.degToRad(-28), MathUtils.degToRad(16)]}
      />
      <Lightformer
        form="rect"
        color="#f2eee8"
        intensity={1.75}
        scale={[0.76, 0.56, 1]}
        position={[2.48, 0.2, 2.58]}
        rotation={[MathUtils.degToRad(-9), MathUtils.degToRad(-31), MathUtils.degToRad(-7)]}
      />
      <Lightformer
        form="rect"
        color="#d9d9d6"
        intensity={1.25}
        scale={[4.5, 1.8, 1]}
        position={[3.62, -0.8, 1.55]}
        rotation={[MathUtils.degToRad(-10), MathUtils.degToRad(-40), MathUtils.degToRad(5)]}
      />
      <Lightformer
        form="rect"
        color="#ffffff"
        intensity={2.75}
        scale={[4.4, 0.58, 1]}
        position={[0.03, -1.08, 1.82]}
        rotation={[MathUtils.degToRad(69), MathUtils.degToRad(1), MathUtils.degToRad(0)]}
      />
      <Lightformer
        form="ring"
        color="#ffffff"
        intensity={0.75}
        scale={2.6}
        position={[0, 0.02, -2.8]}
      />
    </Environment>
  )
}
