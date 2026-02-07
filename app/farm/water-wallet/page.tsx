'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import WaterWallet from '@/components/sections/WaterWallet'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

interface SelectedFarm {
  lat: number | null
  lng: number | null
  totalArea: number
}

// Try to extract "water required (mm)" from various possible API shapes
function findRequirementMm(payload: any): number {
  if (!payload || typeof payload !== 'object') return 0

  const pickFrom = (obj: any): number => {
    if (!obj || typeof obj !== 'object') return 0

    // direct known keys
    const direct =
      obj.cropWaterRequirement ??
      obj.crop_water_requirement ??
      obj.requirement_mm ??
      obj.water_requirement_mm ??
      obj.water_requirement ??
      obj.required ??
      obj.req_mm ??
      obj.water_req ??
      obj.water_req_mm

    if (typeof direct === 'number' && direct > 0) return direct

    // heuristic: any numeric field with "req" / "require" in name
    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === 'number' && /req|require/i.test(key) && value > 0) {
        return value
      }
    }

    return 0
  }

  // 1) root
  let v = pickFrom(payload)
  if (v > 0) return v

  // 2) common containers
  v = pickFrom((payload as any).data)
  if (v > 0) return v
  v = pickFrom((payload as any).result)
  if (v > 0) return v

  // 3) if it's an array or has an array field, inspect first element
  const first = Array.isArray(payload)
    ? payload[0]
    : Array.isArray((payload as any).data)
    ? (payload as any).data[0]
    : Array.isArray((payload as any).results)
    ? (payload as any).results[0]
    : null
  v = pickFrom(first)
  if (v > 0) return v

  return 0
}

// Helper to make crop names user-friendly
function toTitleCase(name: string) {
  return name
    .split(' ')
    .map((word) => (word.length ? word[0].toUpperCase() + word.slice(1) : ''))
    .join(' ')
}

const CROP_GROUPS: Record<string, string[]> = {
  'Small Vegetables': [
    'broccoli',
    'brussel sprouts',
    'cabbage',
    'carrots',
    'cauliflower',
    'celery',
    'garlic',
    'lettuce',
    'onion dry',
    'onion green',
    'onion seed',
    'spinach',
    'radish',
  ],
  Solanaceae: ['egg plant', 'sweet peppers bell', 'tomato'],
  Cucurbitaceae: [
    'cantaloupe',
    'cucumber fresh market',
    'cucumber machine harvest',
    'pumpkin winter squash',
    'squash zucchini',
    'sweet melons',
    'watermelon',
  ],
  'Roots & Tubers': [
    'beets table',
    'cassava year 1',
    'cassava year 2',
    'parsnip',
    'potato',
    'sweet potato',
    'turnip rutabaga',
    'sugar beet',
  ],
  Legumes: [
    'beans green',
    'beans dry pulses',
    'chick pea',
    'fababean fresh',
    'fababean dry seed',
    'grabanzo',
    'green gram',
    'cowpeas',
    'groundnut peanut',
    'lentil',
    'peas fresh',
    'peas dry seed',
    'soybeans',
  ],
  'Perennial Vegetables': ['artichokes', 'asparagus', 'mint', 'strawberries'],
  'Fibre Crops': ['cotton', 'flax', 'sisal'],
  'Oil Crops': ['castorbean', 'rapeseed canola', 'safflower', 'sesame', 'sunflower'],
  Cereals: [
    'barley',
    'oats',
    'spring wheat',
    'winter wheat frozen soils',
    'winter wheat non frozen soils',
    'maize field',
    'maize sweet',
    'millet',
    'sorghum grain',
    'sorghum sweet',
    'rice',
  ],
  Forages: [
    'alfalfa hay averaged',
    'alfalfa hay individual',
    'alfalfa hay seed',
    'bermuda hay averaged',
    'bermuda hay spring seed',
    'clover hay averaged',
    'clover hay individual',
    'rye grass hay',
    'sudan grass hay averaged',
    'sudan grass hay individual',
    'grazing pasture rotated',
    'grazing pasture extensive',
    'turf grass cool season',
    'turf grass warm season',
  ],
  'Sugar Crop': ['sugar cane'],
  'Tropical Fruits & Trees': [
    'banana year 1',
    'banana year 2',
    'cacao',
    'coffee bare ground',
    'coffee with weeds',
    'date palms',
    'palm trees',
    'pineapple bare soil',
    'pineapple grass cover',
    'rubber trees',
    'tea non shaded',
    'tea shaded',
  ],
  'Grapes & Berries': ['berries bushes', 'grapes table raisin', 'grapes wine', 'hops'],
  'Fruit Trees': [
    'almonds no ground cover',
    'apples cherries pears killing frost',
    'apples cherries pears no frost',
    'apples cherries pears active cover killing frost',
    'apples cherries pears active cover no frost',
    'apricots peaches stone fruit killing frost',
    'apricots peaches stone fruit no frost',
    'apricots peaches stone fruit active cover killing frost',
    'apricots peaches stone fruit active cover no frost',
    'avocado no ground cover',
    'citrus no ground cover 70 canopy',
    'citrus no ground cover 50 canopy',
    'citrus no ground cover 20 canopy',
    'citrus active cover 70 canopy',
    'citrus active cover 50 canopy',
    'citrus active cover 20 canopy',
    'conifer trees',
    'kiwi',
    'olives 40 60 canopy',
    'pistachios no ground cover',
    'walnut orchard',
  ],
  Wetlands: [
    'cattails killing frost',
    'cattails no frost',
    'short veg no frost',
    'reed swamp standing water',
    'reed swamp moist soil',
  ],
}

export default function WaterWalletPage() {
  const router = useRouter()
  const [selectedFarm, setSelectedFarm] = useState<SelectedFarm | null>(null)
  const [selectedCrop, setSelectedCrop] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [availableLitres, setAvailableLitres] = useState<number | null>(null)
  const [availableMm, setAvailableMm] = useState<number | null>(null)
  const [walletData, setWalletData] = useState<{
    availableWater: number // litres (total farm)
    cropWaterRequirement: number // litres (total farm, from API)
    cropName: string
    status: 'safe' | 'insolvent'
  } | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const raw = localStorage.getItem('selectedFarm')
      if (!raw) return
      const parsed = JSON.parse(raw) as {
        lat: number | null
        lng: number | null
        totalArea: number
      }
      setSelectedFarm({
        lat: parsed.lat ?? null,
        lng: parsed.lng ?? null,
        totalArea: parsed.totalArea ?? 0,
      })

      // Load total groundwater litres stored after verification
      const gwRaw = localStorage.getItem('gwBalance')
      if (gwRaw) {
        const gw = JSON.parse(gwRaw) as { groundwaterLitres?: number }
        const litres = Number(gw.groundwaterLitres ?? 0) || 0
        setAvailableLitres(litres)
        if (parsed.totalArea) {
          // 1 are = 100 m², and 1 mm over 1 m² = 1 litre
          const areaM2 = parsed.totalArea * 100
          const mm = areaM2 > 0 ? litres / areaM2 : 0
          setAvailableMm(mm)
        }
      }
    } catch (e) {
      console.warn('Failed to read selectedFarm from localStorage', e)
    }
  }, [])

  const handleFetchWaterRequirement = async () => {
    if (!selectedFarm || !selectedFarm.lat || !selectedFarm.lng || !selectedCrop) return

    try {
      setLoading(true)
      setError(null)

      const body = {
        latitude: selectedFarm.lat,
        longitude: selectedFarm.lng,
        crop: selectedCrop,
        farm_area: selectedFarm.totalArea,
      }

      const res = await fetch(
        'https://jalniti-backend-farmer.onrender.com/api/crop/water-requirement',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }
      )

      if (!res.ok) {
        const text = await res.text()
        throw new Error(`Backend error ${res.status}: ${text}`)
      }

      const json: any = await res.json()
      console.log('Water requirement API response', json)

      // We already know available water from gw-balance (total litres for this farm);
      // this API returns crop water requirement (already scaled using farm_area on backend).
      const requirementMmRaw = findRequirementMm(json)

      const requirementLitres = Number(requirementMmRaw) || 0

      // Available water: prefer direct litres from gw-balance; fall back to mm*area if needed.
      const areaM2 = selectedFarm.totalArea * 100
      const fromMm = availableMm != null ? Number(availableMm) * areaM2 : 0
      const availableWater = (availableLitres ?? 0) || fromMm
      const cropWaterRequirement = requirementLitres
      const status: 'safe' | 'insolvent' =
        availableWater >= cropWaterRequirement ? 'safe' : 'insolvent'

      setWalletData({
        availableWater,
        cropWaterRequirement,
        cropName: selectedCrop,
        status,
      })
    } catch (e: any) {
      setError(e?.message || 'Failed to fetch water requirement')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 pb-28">
      <div className="max-w-2xl w-full space-y-6">
        <Card glow="blue">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Water Wallet</h2>
          <p className="text-gray-300 mb-6">
            Select your crop to calculate if your groundwater is enough for this season.
          </p>

          {!selectedFarm && (
            <div className="mb-4 text-sm text-yellow-300">
              No farm data found. Please go back, select a plot, and verify your farm first.
            </div>
          )}

          {selectedFarm && (
            <div className="mb-6 p-4 rounded-xl bg-navy-dark border border-navy-dark text-sm text-gray-300">
              <div className="mb-1 font-semibold">Your Farm</div>
              <div>Latitude: {selectedFarm.lat?.toFixed(6)}</div>
              <div>Longitude: {selectedFarm.lng?.toFixed(6)}</div>
              <div>Area: {selectedFarm.totalArea} ares (from Bhulekh)</div>
              {availableLitres != null && (
                <div className="mt-2">
                  <div>Total groundwater available: {availableLitres.toLocaleString()} L</div>
                  {availableMm != null && (
                    <div>
                      ≈ {availableMm.toFixed(0)} mm of water stored under your farm
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Crop / फसल
              </label>
              <select
                className="input-field"
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
              >
                <option value="">Select a crop</option>
                {Object.entries(CROP_GROUPS).map(([group, crops]) => (
                  <optgroup key={group} label={group}>
                    {crops.map((crop) => (
                      <option key={crop} value={crop}>
                        {toTitleCase(crop)}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {error && <div className="text-sm text-red-400">{error}</div>}

            <Button
              type="button"
              fullWidth
              size="lg"
              disabled={loading || !selectedFarm || !selectedCrop}
              onClick={handleFetchWaterRequirement}
            >
              {loading ? 'Calculating water budget…' : 'Calculate Water Budget'}
            </Button>
          </div>
        </Card>

        {walletData && <WaterWallet data={walletData} />}
      </div>
      {walletData && (
        <div className="fixed bottom-8 left-0 right-0 px-4 flex justify-center z-10">
          <button
            onClick={() => router.push('/farm/smart-swap')}
            className="btn-primary w-full max-w-xl"
          >
            See Better Crop Options
          </button>
        </div>
      )}
    </section>
  )
}
