import { useMemo, useState } from 'react'
import { ProductScene } from './components/ProductScene.jsx'

const COLOR_OPTIONS = [
  { id: 'forest', label: 'Forest Green', hex: '#4d654c' },
  { id: 'lime', label: 'Lime Green', hex: '#9eb545' },
  { id: 'taupe', label: 'Taupe Gray', hex: '#92868e' },
  { id: 'lavender', label: 'Lavender Gray', hex: '#988ca2' },
  { id: 'rose', label: 'Soft Rose', hex: '#c7bcc8' },
  { id: 'freshBlue', label: 'Fresh Blue', hex: '#4aa6cf' },
  { id: 'amber', label: 'Amber Gold', hex: '#d5a332' },
  { id: 'red', label: 'Crimson Red', hex: '#a0141d' },
  { id: 'violet', label: 'Deep Violet', hex: '#3b338f' },
  { id: 'plum', label: 'Plum Wine', hex: '#5a193d' },
  { id: 'graphite', label: 'Graphite Black', hex: '#121416' },
  { id: 'silver', label: 'Misty Silver', hex: '#c3c7c8' },
]

export default function App() {
  const [activeColorId, setActiveColorId] = useState('freshBlue')
  const activeColor = useMemo(
    () => COLOR_OPTIONS.find((color) => color.id === activeColorId) ?? COLOR_OPTIONS[5],
    [activeColorId],
  )

  return (
    <main className="app-shell">
      <section className="hero-copy" aria-label="Product intro">
        <p className="eyebrow">KEYSHOT TO WEBGL BASELINE</p>
        <h1>Studio-grade ring viewer</h1>
        <p>
          HDRI reflections, tuned metallic material, soft studio lights, contact shadows,
          and restrained post-processing for a cleaner real-time product baseline.
        </p>

        <section className="color-picker-card" aria-label="Color picker">
          <div className="color-picker-header">
            <span
              className="color-preview-dot"
              style={{ backgroundColor: activeColor.hex }}
              aria-hidden="true"
            />
            <h3>Colors</h3>
          </div>
          <p>
            Available in {COLOR_OPTIONS.length} colors {activeColor.label}.
          </p>

          <div className="color-swatches" role="radiogroup" aria-label="Ring colors">
            {COLOR_OPTIONS.map((color) => (
              <button
                key={color.id}
                type="button"
                role="radio"
                aria-checked={activeColorId === color.id}
                aria-label={color.label}
                className={`color-swatch ${activeColorId === color.id ? 'is-active' : ''}`}
                style={{ backgroundColor: color.hex }}
                onClick={() => setActiveColorId(color.id)}
              />
            ))}
          </div>
        </section>
      </section>

      <section className="viewer-card" aria-label="Ring 3D preview">
        <ProductScene ringColorHex={activeColor.hex} />
      </section>
    </main>
  )
}
