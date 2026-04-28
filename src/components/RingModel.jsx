import { useGLTF } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'

const BLACK_TITANIUM_TONE = new THREE.Color('#020202')
const DEFAULT_METAL_TONE = new THREE.Color('#bcc2cb')

function normalizeLinearTexture(texture, repeat = [2, 2]) {
  if (!texture) return null
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(repeat[0], repeat[1])
  texture.colorSpace = THREE.NoColorSpace
  texture.needsUpdate = true
  return texture
}

function createMicroRoughnessMap() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size

  const context = canvas.getContext('2d')
  const image = context.createImageData(size, size)

  for (let index = 0; index < image.data.length; index += 4) {
    const noise = Math.random() * 10
    const value = 235 + noise
    image.data[index] = value
    image.data[index + 1] = value
    image.data[index + 2] = value
    image.data[index + 3] = 255
  }

  context.putImageData(image, 0, 0)
  return normalizeLinearTexture(new THREE.CanvasTexture(canvas), [2, 2])
}

function createMicroNormalMap() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const context = canvas.getContext('2d')
  const image = context.createImageData(size, size)

  for (let index = 0; index < image.data.length; index += 4) {
    const nx = 118 + Math.random() * 20
    const ny = 118 + Math.random() * 20
    image.data[index] = nx
    image.data[index + 1] = ny
    image.data[index + 2] = 255
    image.data[index + 3] = 255
  }

  context.putImageData(image, 0, 0)
  return normalizeLinearTexture(new THREE.CanvasTexture(canvas), [3, 3])
}

function createFacetNormalMap() {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#8080ff'
  ctx.fillRect(0, 0, size, size)

  const tile = 96
  for (let y = 0; y < size; y += tile) {
    for (let x = 0; x < size; x += tile) {
      ctx.beginPath()
      ctx.moveTo(x + 8, y + tile - 8)
      ctx.lineTo(x + tile * 0.5, y + 10)
      ctx.lineTo(x + tile - 8, y + tile - 8)
      ctx.closePath()
      ctx.fillStyle = '#8f8fff'
      ctx.fill()

      ctx.beginPath()
      ctx.moveTo(x + 14, y + 14)
      ctx.lineTo(x + tile * 0.45, y + tile * 0.35)
      ctx.lineTo(x + tile * 0.25, y + tile * 0.8)
      ctx.closePath()
      ctx.fillStyle = '#6f9bff'
      ctx.fill()

      ctx.beginPath()
      ctx.moveTo(x + tile * 0.55, y + tile * 0.28)
      ctx.lineTo(x + tile - 14, y + 14)
      ctx.lineTo(x + tile * 0.74, y + tile * 0.8)
      ctx.closePath()
      ctx.fillStyle = '#9db3ff'
      ctx.fill()
    }
  }

  return normalizeLinearTexture(new THREE.CanvasTexture(canvas), [1.35, 1.35])
}

function createAOMap() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.18,
    size / 2,
    size / 2,
    size * 0.58,
  )
  gradient.addColorStop(0, '#fafafa')
  gradient.addColorStop(0.72, '#cfcfcf')
  gradient.addColorStop(1, '#999999')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  return normalizeLinearTexture(new THREE.CanvasTexture(canvas), [1, 1])
}

function createInnerDetailMap() {
  const width = 2048
  const height = 512
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#101317'
  ctx.fillRect(0, 0, width, height)

  ctx.strokeStyle = 'rgba(236,243,252,0.28)'
  ctx.lineWidth = 2.5
  for (let i = 0; i < 3; i += 1) {
    const y = 94 + i * 18
    ctx.beginPath()
    ctx.moveTo(120, y)
    ctx.lineTo(width - 120, y)
    ctx.stroke()
  }

  ctx.font = '700 84px "Segoe UI", Arial, sans-serif'
  ctx.fillStyle = 'rgba(246,250,255,0.68)'
  ctx.fillText('AIX', 180, 302)

  ctx.font = '600 50px "Segoe UI", Arial, sans-serif'
  ctx.fillStyle = 'rgba(236,244,255,0.52)'
  ctx.fillText('SIZE 10', 520, 302)
  ctx.fillText('SERIAL A1X-2026-04821', 860, 302)
  ctx.fillText('IP68   5ATM   CE', 1500, 302)

  ctx.beginPath()
  ctx.arc(128, 256, 42, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(242,248,255,0.62)'
  ctx.lineWidth = 7
  ctx.setLineDash([10, 10])
  ctx.stroke()
  ctx.setLineDash([])

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.ClampToEdgeWrapping
  texture.repeat.set(1, 1)
  texture.offset.set(0, 0)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true

  return texture
}

function classifyMaterialRole(meshName, materialName) {
  const name = `${meshName} ${materialName}`.toLowerCase()
  if (/(logo|mark|brand|text|serial|size)/.test(name)) return 'logo'
  if (/(sensor|window|optic|lens)/.test(name)) return 'sensor'
  if (/(inner|inside|lining|inlay)/.test(name)) return 'inner'
  if (/(rim|edge|frame|bezel|border)/.test(name)) return 'rim'
  if (/(shell|outer|body|main|ceramic|black|ring)/.test(name)) return 'shell'
  return 'rim'
}

function createLayeredMaterial(sourceMaterial, maps, ringColorHex, role) {
  const baseColorMap =
    role === 'inner'
      ? maps.innerDetailMap.clone()
      : sourceMaterial?.map
        ? sourceMaterial.map.clone()
        : null
  const originalNormal = sourceMaterial?.normalMap ? sourceMaterial.normalMap.clone() : null
  const originalAo = sourceMaterial?.aoMap ? sourceMaterial.aoMap.clone() : null
  const originalMetalness = sourceMaterial?.metalnessMap
    ? sourceMaterial.metalnessMap.clone()
    : sourceMaterial?.roughnessMap
      ? sourceMaterial.roughnessMap.clone()
      : null

  if (baseColorMap) {
    baseColorMap.colorSpace = THREE.SRGBColorSpace
    baseColorMap.wrapS = THREE.RepeatWrapping
    baseColorMap.wrapT = THREE.ClampToEdgeWrapping
    baseColorMap.repeat.set(1, 1)
    baseColorMap.needsUpdate = true
  }

  const themeBlue = new THREE.Color(ringColorHex || '#4aa6cf')
  const themeMetal = new THREE.Color(ringColorHex || DEFAULT_METAL_TONE)

  const tuning = {
    shell: {
      color: themeBlue.clone().lerp(BLACK_TITANIUM_TONE, 0.44),
      metalness: 0.08,
      roughness: 0.26,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 2.8,
      normalScale: new THREE.Vector2(0.56, 0.56),
      aoMapIntensity: 0.84,
      normalMap: maps.facetNormalMap.clone(),
    },
    rim: {
      color: themeMetal,
      metalness: 1,
      roughness: 0.15,
      clearcoat: 0.38,
      clearcoatRoughness: 0.12,
      envMapIntensity: 2.55,
      normalScale: new THREE.Vector2(0.34, 0.34),
      aoMapIntensity: 0.62,
      normalMap: maps.microNormalMap.clone(),
    },
    inner: {
      color: new THREE.Color('#f2f6ff'),
      metalness: 0.5,
      roughness: 0.1,
      clearcoat: 0.9,
      clearcoatRoughness: 0.06,
      envMapIntensity: 2.2,
      normalScale: new THREE.Vector2(0.18, 0.18),
      aoMapIntensity: 0.95,
      normalMap: maps.microNormalMap.clone(),
      emissive: new THREE.Color('#0b0d12'),
      emissiveIntensity: 0.16,
    },
    sensor: {
      color: new THREE.Color('#0e1117'),
      metalness: 0.2,
      roughness: 0.08,
      clearcoat: 0.96,
      clearcoatRoughness: 0.04,
      envMapIntensity: 2.95,
      normalScale: new THREE.Vector2(0.12, 0.12),
      aoMapIntensity: 1,
      normalMap: maps.microNormalMap.clone(),
    },
    logo: {
      color: new THREE.Color('#ccd2dc'),
      metalness: 1,
      roughness: 0.22,
      clearcoat: 0.2,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.8,
      normalScale: new THREE.Vector2(0.06, 0.06),
      aoMapIntensity: 0.72,
      normalMap: maps.microNormalMap.clone(),
      emissive: new THREE.Color('#0f1014'),
      emissiveIntensity: 0.22,
    },
  }[role]

  const normalMap = normalizeLinearTexture(originalNormal || tuning.normalMap)
  const aoMap = normalizeLinearTexture(originalAo || maps.aoMap.clone(), [1, 1])
  const metalnessMap = normalizeLinearTexture(originalMetalness)
  const roughnessMap = normalizeLinearTexture(maps.roughnessMap.clone(), [2, 2])

  const material = new THREE.MeshPhysicalMaterial({
    name: `${sourceMaterial?.name || 'ring'}-${role}-web`,
    color: tuning.color,
    map: baseColorMap,
    normalMap,
    normalScale: tuning.normalScale,
    aoMap,
    aoMapIntensity: tuning.aoMapIntensity,
    metalnessMap,
    roughnessMap,
    metalness: tuning.metalness,
    roughness: tuning.roughness,
    envMapIntensity: tuning.envMapIntensity,
    clearcoat: tuning.clearcoat,
    clearcoatRoughness: tuning.clearcoatRoughness,
    specularIntensity: 1,
    specularColor: new THREE.Color('#ffffff'),
    sheen: 0.04,
    sheenRoughness: 0.6,
    emissive: tuning.emissive || new THREE.Color('#000000'),
    emissiveIntensity: tuning.emissiveIntensity || 0,
    side: THREE.DoubleSide,
  })

  if (role === 'shell') {
    material.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
        #include <map_fragment>
        float stripe = smoothstep(0.35, 0.9, abs(vNormal.y));
        vec3 coolTint = vec3(0.02, 0.18, 0.45);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb + coolTint, stripe * 0.14);
        `,
      )
    }
    material.needsUpdate = true
  }

  return material
}

export function RingModel({ ringColorHex = '#4aa6cf' }) {
  const gltf = useGLTF('/assets/ring.glb')
  const maps = useMemo(
    () => ({
      roughnessMap: createMicroRoughnessMap(),
      microNormalMap: createMicroNormalMap(),
      facetNormalMap: createFacetNormalMap(),
      aoMap: createAOMap(),
      innerDetailMap: createInnerDetailMap(),
    }),
    [],
  )
  const scene = useMemo(() => {
    const clonedScene = gltf.scene.clone(true)
    let hasInnerRole = false
    const meshCandidates = []

    clonedScene.traverse((object) => {
      if (!object.isMesh) {
        return
      }

      object.castShadow = true
      object.receiveShadow = true

      if (object.geometry.attributes.uv2 === undefined && object.geometry.attributes.uv) {
        object.geometry.setAttribute('uv2', object.geometry.attributes.uv)
      }

      const sourceMaterial = object.material
      const role = classifyMaterialRole(object.name || '', sourceMaterial?.name || '')
      if (role === 'inner') {
        hasInnerRole = true
      }

      object.material = createLayeredMaterial(sourceMaterial, maps, ringColorHex, role)
      const bounds = new THREE.Box3().setFromObject(object).getSize(new THREE.Vector3())
      meshCandidates.push({
        object,
        sourceMaterial,
        role,
        volumeHint: bounds.x * bounds.y * bounds.z,
      })
    })

    if (!hasInnerRole && meshCandidates.length > 0) {
      meshCandidates.sort((a, b) => a.volumeHint - b.volumeHint)
      const fallbackInner = meshCandidates[0]
      fallbackInner.object.material = createLayeredMaterial(
        fallbackInner.sourceMaterial,
        maps,
        ringColorHex,
        'inner',
      )
    }

    const box = new THREE.Box3().setFromObject(clonedScene)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const maxAxis = Math.max(size.x, size.y, size.z)
    const scaleFactor = 2.12 / maxAxis

    clonedScene.scale.setScalar(scaleFactor)
    clonedScene.position.copy(center).multiplyScalar(-scaleFactor)

    return clonedScene
  }, [gltf.scene, maps, ringColorHex])

  return (
    <group rotation={[0.42, -0.34, -0.28]} position={[0, 0, 0]}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload('/assets/ring.glb')
