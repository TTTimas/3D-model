export function StudioLighting() {
  return (
    <>
      <ambientLight intensity={0.055} />
      <rectAreaLight
        color="#ffffff"
        intensity={3.7}
        width={6.4}
        height={2.8}
        position={[-2.9, 1.04, 2.18]}
        rotation={[-0.12, -0.64, -0.05]}
      />
      <rectAreaLight
        color="#f7f7f5"
        intensity={2.8}
        width={6}
        height={0.72}
        position={[0.2, 2.36, 2.44]}
        rotation={[-0.54, -0.03, 0.05]}
      />
      <rectAreaLight
        color="#ffffff"
        intensity={2.3}
        width={0.62}
        height={3}
        position={[2.46, 0.78, 2.52]}
        rotation={[0.04, -0.95, 0.08]}
      />
      <rectAreaLight
        color="#ece6de"
        intensity={1.45}
        width={3.6}
        height={0.58}
        position={[0.12, -1.18, 1.78]}
        rotation={[0.8, 0.06, 0.03]}
      />
      <directionalLight
        castShadow
        color="#ffffff"
        intensity={0.52}
        position={[0.96, 3.9, 2.9]}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.00014}
      />
    </>
  )
}
