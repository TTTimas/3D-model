import { Bloom, DepthOfField, EffectComposer, N8AO, SMAA, Vignette } from '@react-three/postprocessing'

export function PostEffects() {
  return (
    <EffectComposer multisampling={4}>
      <N8AO aoRadius={0.32} intensity={1.12} distanceFalloff={0.9} />
      <Bloom intensity={0.06} luminanceThreshold={0.9} luminanceSmoothing={0.2} mipmapBlur />
      <DepthOfField focusDistance={0.012} focalLength={0.025} bokehScale={1.2} />
      <Vignette darkness={0.12} offset={0.5} />
      <SMAA />
    </EffectComposer>
  )
}
