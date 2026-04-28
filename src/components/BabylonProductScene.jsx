import {
  ArcRotateCamera,
  Color3,
  Color4,
  DefaultRenderingPipeline,
  DirectionalLight,
  Engine,
  HDRCubeTexture,
  HemisphericLight,
  ImageProcessingConfiguration,
  MeshBuilder,
  PBRMaterial,
  Scene,
  SceneLoader,
  ShadowGenerator,
  SpotLight,
  StandardMaterial,
  Texture,
  TransformNode,
  VertexBuffer,
  VertexData,
  Vector3,
} from '@babylonjs/core'
import '@babylonjs/loaders/glTF'
import { useEffect, useRef } from 'react'

const MATERIAL_PRESETS = {
  forest: {
    albedoColor: [0.27, 0.34, 0.27],
    metallic: 0.82,
    roughness: 0.24,
    environmentIntensity: 1.25,
    directIntensity: 0.35,
    specularIntensity: 0.84,
    clearCoatIntensity: 0.2,
    clearCoatRoughness: 0.22,
    sheenIntensity: 0.08,
    sheenRoughness: 0.72,
    sheenColor: [0.23, 0.27, 0.24],
  },
  lime: {
    albedoColor: [0.57, 0.66, 0.26],
    metallic: 0.78,
    roughness: 0.25,
    environmentIntensity: 1.25,
    directIntensity: 0.35,
    specularIntensity: 0.82,
    clearCoatIntensity: 0.19,
    clearCoatRoughness: 0.23,
    sheenIntensity: 0.08,
    sheenRoughness: 0.72,
    sheenColor: [0.34, 0.4, 0.21],
  },
  taupe: {
    albedoColor: [0.5, 0.46, 0.49],
    metallic: 0.8,
    roughness: 0.25,
    environmentIntensity: 1.24,
    directIntensity: 0.35,
    specularIntensity: 0.82,
    clearCoatIntensity: 0.2,
    clearCoatRoughness: 0.22,
    sheenIntensity: 0.08,
    sheenRoughness: 0.72,
    sheenColor: [0.33, 0.3, 0.33],
  },
  lavender: {
    albedoColor: [0.54, 0.5, 0.58],
    metallic: 0.79,
    roughness: 0.25,
    environmentIntensity: 1.24,
    directIntensity: 0.35,
    specularIntensity: 0.82,
    clearCoatIntensity: 0.2,
    clearCoatRoughness: 0.22,
    sheenIntensity: 0.08,
    sheenRoughness: 0.72,
    sheenColor: [0.34, 0.31, 0.37],
  },
  blush: {
    albedoColor: [0.74, 0.68, 0.73],
    metallic: 0.76,
    roughness: 0.26,
    environmentIntensity: 1.24,
    directIntensity: 0.35,
    specularIntensity: 0.8,
    clearCoatIntensity: 0.18,
    clearCoatRoughness: 0.24,
    sheenIntensity: 0.07,
    sheenRoughness: 0.73,
    sheenColor: [0.44, 0.4, 0.44],
  },
  freshBlue: {
    albedoColor: [0.28, 0.68, 0.82],
    metallic: 0.8,
    roughness: 0.23,
    environmentIntensity: 1.28,
    directIntensity: 0.36,
    specularIntensity: 0.84,
    clearCoatIntensity: 0.22,
    clearCoatRoughness: 0.2,
    sheenIntensity: 0.08,
    sheenRoughness: 0.72,
    sheenColor: [0.22, 0.45, 0.54],
  },
  amber: {
    albedoColor: [0.82, 0.63, 0.2],
    metallic: 0.78,
    roughness: 0.24,
    environmentIntensity: 1.24,
    directIntensity: 0.35,
    specularIntensity: 0.82,
    clearCoatIntensity: 0.2,
    clearCoatRoughness: 0.22,
    sheenIntensity: 0.08,
    sheenRoughness: 0.72,
    sheenColor: [0.5, 0.37, 0.16],
  },
  red: {
    albedoColor: [0.64, 0.09, 0.13],
    metallic: 0.8,
    roughness: 0.23,
    environmentIntensity: 1.26,
    directIntensity: 0.36,
    specularIntensity: 0.84,
    clearCoatIntensity: 0.22,
    clearCoatRoughness: 0.2,
    sheenIntensity: 0.09,
    sheenRoughness: 0.7,
    sheenColor: [0.4, 0.08, 0.12],
  },
  violet: {
    albedoColor: [0.25, 0.22, 0.62],
    metallic: 0.82,
    roughness: 0.23,
    environmentIntensity: 1.26,
    directIntensity: 0.36,
    specularIntensity: 0.84,
    clearCoatIntensity: 0.22,
    clearCoatRoughness: 0.2,
    sheenIntensity: 0.09,
    sheenRoughness: 0.7,
    sheenColor: [0.19, 0.17, 0.44],
  },
  burgundy: {
    albedoColor: [0.31, 0.09, 0.2],
    metallic: 0.84,
    roughness: 0.22,
    environmentIntensity: 1.26,
    directIntensity: 0.36,
    specularIntensity: 0.86,
    clearCoatIntensity: 0.22,
    clearCoatRoughness: 0.2,
    sheenIntensity: 0.09,
    sheenRoughness: 0.7,
    sheenColor: [0.24, 0.08, 0.16],
  },
  black: {
    albedoColor: [0.09, 0.09, 0.095],
    metallic: 0.92,
    roughness: 0.2,
    environmentIntensity: 1.24,
    directIntensity: 0.34,
    specularIntensity: 0.92,
    clearCoatIntensity: 0.24,
    clearCoatRoughness: 0.18,
    sheenIntensity: 0.07,
    sheenRoughness: 0.75,
    sheenColor: [0.24, 0.25, 0.27],
  },
  silver: {
    albedoColor: [0.76, 0.78, 0.79],
    metallic: 0.9,
    roughness: 0.24,
    environmentIntensity: 1.2,
    directIntensity: 0.34,
    specularIntensity: 0.78,
    clearCoatIntensity: 0.16,
    clearCoatRoughness: 0.25,
    sheenIntensity: 0.04,
    sheenRoughness: 0.78,
    sheenColor: [0.48, 0.49, 0.5],
  },
}

function getModelBounds(meshes) {
  const renderMeshes = meshes.filter((mesh) => mesh.getTotalVertices && mesh.getTotalVertices() > 0)
  const min = new Vector3(Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY)
  const max = new Vector3(Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY)

  renderMeshes.forEach((mesh) => {
    mesh.computeWorldMatrix(true)
    const bounds = mesh.getBoundingInfo().boundingBox
    min.minimizeInPlace(bounds.minimumWorld)
    max.maximizeInPlace(bounds.maximumWorld)
  })

  return {
    center: min.add(max).scale(0.5),
    size: max.subtract(min),
  }
}

function createMicroNormalTexture(scene) {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  if (!ctx) return null

  const image = ctx.createImageData(size, size)
  const data = image.data

  for (let i = 0; i < data.length; i += 4) {
    const nx = 128 + Math.floor((Math.random() - 0.5) * 16)
    const ny = 128 + Math.floor((Math.random() - 0.5) * 16)
    const nz = 248 + Math.floor(Math.random() * 6)
    data[i] = nx
    data[i + 1] = ny
    data[i + 2] = nz
    data[i + 3] = 255
  }

  ctx.putImageData(image, 0, 0)

  const texture = new Texture(canvas.toDataURL('image/png'), scene, true, false, Texture.TRILINEAR_SAMPLINGMODE)
  texture.wrapU = Texture.WRAP_ADDRESSMODE
  texture.wrapV = Texture.WRAP_ADDRESSMODE
  texture.uScale = 4.2
  texture.vScale = 4.2
  texture.gammaSpace = false
  return texture
}

function ensureMeshNormals(mesh) {
  const positions = mesh.getVerticesData(VertexBuffer.PositionKind)
  const indices = mesh.getIndices()
  const normals = mesh.getVerticesData(VertexBuffer.NormalKind)

  if (!positions || !indices) return
  if (normals && normals.length > 0) return

  const computedNormals = []
  VertexData.ComputeNormals(positions, indices, computedNormals)
  mesh.setVerticesData(VertexBuffer.NormalKind, computedNormals, true)
}

function createRingMaterial(scene, sourceMaterial, colorPreset) {
  const material = new PBRMaterial('commercial-black-titanium', scene)
  const microNormal = createMicroNormalTexture(scene)
  const preset = MATERIAL_PRESETS[colorPreset] || MATERIAL_PRESETS.freshBlue

  material.albedoColor = Color3.FromArray(preset.albedoColor)
  material.albedoTexture = null
  material.metallic = preset.metallic
  material.roughness = preset.roughness
  material.environmentIntensity = preset.environmentIntensity
  material.directIntensity = preset.directIntensity
  material.specularIntensity = preset.specularIntensity
  material.enableSpecularAntiAliasing = true

  material.clearCoat.isEnabled = true
  material.clearCoat.intensity = preset.clearCoatIntensity * 0.65
  material.clearCoat.roughness = Math.min(1, preset.clearCoatRoughness + 0.08)

  // Sheen often creates a synthetic "painted" lobe on metals.
  material.sheen.isEnabled = false

  material.metallicTexture = sourceMaterial?.metallicTexture || null
  material.useRoughnessFromMetallicTextureGreen = true
  material.useMetallnessFromMetallicTextureBlue = true
  material.ambientTexture = sourceMaterial?.ambientTexture || null
  material.ambientTextureStrength = 0.35

  if (material.metallicTexture) material.metallicTexture.gammaSpace = false
  if (material.ambientTexture) material.ambientTexture.gammaSpace = false

  if (sourceMaterial?.bumpTexture) {
    material.bumpTexture = sourceMaterial.bumpTexture
    material.bumpTexture.level = 0.14
    material.bumpTexture.gammaSpace = false
  } else if (microNormal) {
    material.bumpTexture = microNormal
    material.bumpTexture.level = 0.04
  }

  material.clearCoat.bumpTexture = null

  return material
}

export function BabylonProductScene({ colorPreset = 'graphite' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const engine = new Engine(canvas, true, {
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
      stencil: true,
    })

    const scene = new Scene(engine)
    scene.clearColor = new Color4(0.93, 0.93, 0.92, 1)
    scene.environmentIntensity = 0.55

    const camera = new ArcRotateCamera(
      'product-camera',
      Math.PI * 0.18,
      Math.PI * 0.43,
      4.5,
      Vector3.Zero(),
      scene,
    )
    camera.attachControl(canvas, true)
    camera.lowerRadiusLimit = 2.4
    camera.upperRadiusLimit = 6
    camera.wheelPrecision = 45
    camera.panningSensibility = 0
    camera.useAutoRotationBehavior = true
    camera.autoRotationBehavior.idleRotationSpeed = 0.28
    camera.autoRotationBehavior.idleRotationWaitTime = 900

    const envTexture = new HDRCubeTexture('/assets/ring.hdr', scene, 512, false, true, false, true)
    scene.environmentTexture = envTexture

    const fillLight = new HemisphericLight('soft-fill', new Vector3(0, 1, 0), scene)
    fillLight.intensity = 0.075
    fillLight.diffuse = new Color3(1, 1, 1)

    const keyLight = new DirectionalLight('key-shadow-light', new Vector3(-0.4, -0.82, -0.28), scene)
    keyLight.position = new Vector3(2.5, 4.8, 2.1)
    keyLight.intensity = 0.58

    const innerFill = new SpotLight(
      'inner-fill-light',
      new Vector3(0.25, 0.42, 1.8),
      new Vector3(-0.12, -0.16, -1),
      Math.PI / 4.1,
      22,
      scene,
    )
    innerFill.intensity = 0.16
    innerFill.diffuse = new Color3(1, 0.99, 0.98)

    const rimLight = new SpotLight(
      'edge-rim-light',
      new Vector3(1.55, 0.82, -1.1),
      new Vector3(-0.82, -0.16, 0.72),
      Math.PI / 8.2,
      24,
      scene,
    )
    rimLight.intensity = 0.11
    rimLight.diffuse = new Color3(0.95, 0.97, 1)

    const shadowGenerator = new ShadowGenerator(2048, keyLight)
    shadowGenerator.useBlurExponentialShadowMap = true
    shadowGenerator.blurKernel = 28
    shadowGenerator.darkness = 0.22

    const ground = MeshBuilder.CreateDisc('soft-ground-reflection', { radius: 1.2, tessellation: 96 }, scene)
    ground.rotation.x = Math.PI / 2
    ground.position.y = -0.86

    const groundMaterial = new StandardMaterial('soft-ground-material', scene)
    groundMaterial.diffuseColor = new Color3(0.6, 0.6, 0.58)
    groundMaterial.alpha = 0.02
    ground.material = groundMaterial
    ground.receiveShadows = true

    const pipeline = new DefaultRenderingPipeline('commercial-render-pipeline', true, scene, [camera])
    pipeline.samples = 4
    pipeline.fxaaEnabled = true
    pipeline.bloomEnabled = false
    pipeline.bloomThreshold = 1
    pipeline.bloomWeight = 0
    pipeline.bloomKernel = 32
    pipeline.imageProcessingEnabled = true
    pipeline.imageProcessing.toneMappingEnabled = true
    pipeline.imageProcessing.toneMappingType = ImageProcessingConfiguration.TONEMAPPING_ACES
    pipeline.imageProcessing.exposure = 0.96
    pipeline.imageProcessing.contrast = 1.06
    pipeline.imageProcessing.vignetteEnabled = true
    pipeline.imageProcessing.vignetteWeight = 0.45
    pipeline.imageProcessing.vignetteColor = new Color4(0.92, 0.9, 0.86, 1)

    let disposed = false

    SceneLoader.ImportMeshAsync('', '/assets/', 'ring.glb', scene).then((result) => {
      if (disposed) {
        return
      }

      const renderMeshes = result.meshes.filter((mesh) => mesh.getTotalVertices && mesh.getTotalVertices() > 0)
      const bounds = getModelBounds(renderMeshes)
      const maxAxis = Math.max(bounds.size.x, bounds.size.y, bounds.size.z)
      const scaleFactor = 2 / maxAxis
      const root = new TransformNode('normalized-ring-root', scene)

      camera.setTarget(Vector3.Zero())
      camera.radius = 3.85

      renderMeshes.forEach((mesh) => {
        ensureMeshNormals(mesh)
        mesh.setParent(root)
        mesh.receiveShadows = true
        shadowGenerator.addShadowCaster(mesh)
        const material = createRingMaterial(scene, mesh.material, colorPreset)
        mesh.material = material
      })

      root.scaling = new Vector3(scaleFactor, scaleFactor, scaleFactor)
      root.position = bounds.center.scale(-scaleFactor)
      root.rotation = new Vector3(0.08, -0.35, 0.02)
      root.computeWorldMatrix(true)
      renderMeshes.forEach((mesh) => mesh.computeWorldMatrix(true))

      const normalizedBounds = getModelBounds(renderMeshes)
      root.position.subtractInPlace(normalizedBounds.center)
    })

    engine.runRenderLoop(() => {
      scene.render()
    })

    const handleResize = () => {
      engine.resize()
    }
    window.addEventListener('resize', handleResize)

    return () => {
      disposed = true
      window.removeEventListener('resize', handleResize)
      scene.dispose()
      engine.dispose()
    }
  }, [colorPreset])

  return <canvas ref={canvasRef} className="product-canvas" aria-label="Babylon.js commercial ring viewer" />
}
