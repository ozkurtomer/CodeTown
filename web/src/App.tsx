import { useEffect, useMemo, useState, type ChangeEvent } from 'react'
import { Canvas } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'

type BuildingData = {
  name: string
  filePath: string
  lineCount: number
  methodCount: number
  maxMethodComplexity: number
}

type CityData = {
  schemaVersion: number
  buildings: BuildingData[]
}

type CityOption = {
  id: string
  label: string
  repo?: string
}

const BASE = import.meta.env.BASE_URL
const SPIN = Number(new URLSearchParams(window.location.search).get('spin')) || 0.6

function parseCity(data: unknown): CityData {
  const city = data as CityData

  if (city?.schemaVersion !== 1 || !Array.isArray(city.buildings)) {
    throw new Error('Şehir verisinin biçimi desteklenmiyor.')
  }

  return city
}

function cityUrl(id: string | null): string {
  return id ? `${BASE}cities/${encodeURIComponent(id)}.json` : `${BASE}city.json`
}

function buildingHeight(lineCount: number): number {
  return Math.max(0.5, Math.sqrt(lineCount) * 0.35)
}

function getBuildingColor(complexity: number): string {
  if (complexity === 0) {
    return '#9aa7a0'
  }

  if (complexity <= 5) {
    return '#4f946f'
  }

  if (complexity <= 10) {
    return '#dca64d'
  }

  return '#c85f55'
}

export default function App() {
  const [city, setCity] = useState<CityData | null>(null)
  const [selected, setSelected] = useState<BuildingData | null>(null)
  const [hovered, setHovered] = useState<BuildingData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [options, setOptions] = useState<CityOption[]>([])
  const [cityId, setCityId] = useState<string | null>(
    () => new URLSearchParams(window.location.search).get('city'),
  )
  const [autoRotate, setAutoRotate] = useState(true)

  useEffect(() => {
    fetch(`${BASE}cities/index.json`, { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : []))
      .then((list: CityOption[]) => {
        if (Array.isArray(list)) {
          setOptions(list)
          setCityId((current) => current ?? list[0]?.id ?? null)
        }
      })
      .catch(() => setOptions([]))
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    async function loadCity() {
      try {
        const response = await fetch(cityUrl(cityId), {
          signal: controller.signal,
          cache: 'no-store',
        })

        if (!response.ok) {
          throw new Error('city.json okunamadı. public klasörünü kontrol et.')
        }

        setCity(parseCity(await response.json()))
        setSelected(null)
        setError(null)
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Veri yüklenemedi.')
        }
      }
    }

    void loadCity()

    return () => controller.abort()
  }, [cityId])

  const landmarks = useMemo(() => {
    if (!city) {
      return new Set<BuildingData>()
    }

    return new Set(
      [...city.buildings]
        .sort((a, b) => b.lineCount - a.lineCount)
        .slice(0, 5),
    )
  }, [city])

  function selectCity(id: string) {
    const url = new URL(window.location.href)
    url.searchParams.set('city', id)
    window.history.replaceState(null, '', url)
    setCityId(id)
  }

  async function loadFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    try {
      setCity(parseCity(JSON.parse(await file.text())))
      setSelected(null)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Dosya okunamadı.')
    }
  }

  if (error) {
    return <div className="message">{error}</div>
  }

  if (!city) {
    return <div className="message">Şehir yükleniyor…</div>
  }

  const columns = Math.max(1, Math.ceil(Math.sqrt(city.buildings.length)))
  const rows = Math.ceil(city.buildings.length / columns)
  const groundSize = Math.max(12, columns * 3 + 4, rows * 3 + 4)
  const maxHeight = Math.max(
    0,
    ...city.buildings.map((building) => buildingHeight(building.lineCount)),
  )
  const zoom = Math.min(48, 520 / (groundSize * 0.8 + maxHeight))
  const targetY = Math.max(1.5, maxHeight / 4)
  const currentOption = options.find((option) => option.id === cityId)

  return (
    <main className="app">
      <header className="header">
        <div>
          <span className="eyebrow">KODUNUN BİR ADRESİ VAR</span>
          <h1>CodeTown<span>3D</span></h1>
        </div>

        <div className="toolbar">
          {options.length > 0 && (
            <select
              className="badge"
              value={cityId ?? ''}
              onChange={(event) => selectCity(event.target.value)}
              aria-label="Şehir seç"
            >
              {options.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          )}

          <label className="badge upload">
            city.json yükle
            <input type="file" accept="application/json,.json" onChange={loadFile} />
          </label>

          <span className="badge">{city.buildings.length} bina</span>
        </div>
      </header>

      <div className="workspace">
        <section className="scene" aria-label="Kod şehri">
          <Canvas
            shadows
            orthographic
            key={cityId ?? 'local'}
            camera={{ position: [40, 40, 40], zoom, near: -500, far: 1000 }}
            onPointerMissed={() => setSelected(null)}
            fallback={<p>3D görünüm için WebGL desteği gerekiyor.</p>}
          >
            <color attach="background" args={['#dce6df']} />

            <ambientLight intensity={1.2} />
            <directionalLight
              position={[8, 16, 8]}
              intensity={2}
              castShadow
            />

            <mesh position={[0, -0.15, 0]} receiveShadow>
              <boxGeometry args={[groundSize, 0.3, groundSize]} />
              <meshStandardMaterial color="#829d8b" />
            </mesh>

            <gridHelper
              args={[groundSize, groundSize, '#536e60', '#779482']}
              position={[0, 0.01, 0]}
            />

            {city.buildings.map((building, index) => {
              const height = buildingHeight(building.lineCount)
              const x = (index % columns - (columns - 1) / 2) * 3
              const z = (Math.floor(index / columns) - (rows - 1) / 2) * 3
              const isSelected = selected === building
              const showLabel =
                isSelected || hovered === building || landmarks.has(building)

              return (
                <group
                  key={`${building.filePath}:${building.name}:${index}`}
                  position={[x, 0, z]}
                  onClick={(event) => {
                    event.stopPropagation()
                    setSelected(building)
                  }}
                  onPointerOver={(event) => {
                    event.stopPropagation()
                    setHovered(building)
                  }}
                  onPointerOut={() =>
                    setHovered((current) => (current === building ? null : current))
                  }
                >
                  <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
                    <boxGeometry args={[1.5, height, 1.5]} />
                    <meshStandardMaterial
                      color={getBuildingColor(building.maxMethodComplexity)}
                      emissive={isSelected ? '#ffffff' : '#000000'}
                      emissiveIntensity={isSelected ? 0.15 : 0}
                      roughness={0.8}
                    />
                  </mesh>

                  <mesh position={[0, height + 0.1, 0]} castShadow>
                    <boxGeometry args={[1.7, 0.2, 1.7]} />
                    <meshStandardMaterial color="#e9dfc9" />
                  </mesh>

                  {showLabel && (
                    <Html
                      position={[0, height + 1, 0]}
                      center
                      occlude={false}
                      zIndexRange={[1000, 100]}
                      style={{ pointerEvents: 'none' }}
                    >
                      <span className="building-label">
                        {building.name}
                      </span>
                    </Html>
                  )}
                </group>
              )
            })}

            <OrbitControls
              makeDefault
              autoRotate={autoRotate}
              autoRotateSpeed={SPIN}
              onStart={() => setAutoRotate(false)}
              target={[0, targetY, 0]}
              minZoom={15}
              maxZoom={120}
              maxPolarAngle={Math.PI / 2.2}
            />
          </Canvas>

          <div className="scene-hint">
            Sürükle: döndür · Tekerlek: yakınlaş · Bina: seç
          </div>
        </section>

        <aside className="panel">
          <span className="eyebrow">BİNA İNCELEMESİ</span>

          {selected ? (
            <>
              <h2>{selected.name}</h2>

              <div className="metric">
                <span>Satır sayısı</span>
                <strong>{selected.lineCount}</strong>
              </div>

              <div className="metric">
                <span>Metot sayısı</span>
                <strong>{selected.methodCount}</strong>
              </div>

              <div className="metric">
                <span>Karmaşıklık (maks.)</span>
                <strong>{selected.maxMethodComplexity}</strong>
              </div>

              <h3>Kaynak dosya</h3>
              <p className="file-path">{selected.filePath}</p>
            </>
          ) : (
            <>
              <h2>Mahallene hoş geldin.</h2>
              <p>Bir binaya tıklayarak sınıfın ölçümlerini incele.</p>
              {currentOption?.repo && (
                <p>
                  Kaynak:{' '}
                  <a href={currentOption.repo} target="_blank" rel="noreferrer">
                    {currentOption.repo.replace('https://github.com/', '')}
                  </a>
                </p>
              )}
            </>
          )}

          <p className="legend">
            Yükseklik: sınıfın satır sayısı (karekök ölçekli).
            <br />
            Renk: en karmaşık metodun değeri.
            <br />
            Yeşil: 1–5 · Sarı: 6–10 · Kırmızı: 11+
            <br />
            Gri: ölçülebilen metot yok.
          </p>
        </aside>
      </div>
    </main>
  )
}