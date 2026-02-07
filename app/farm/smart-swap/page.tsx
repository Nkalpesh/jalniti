'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Card from '@/components/ui/Card'

interface SelectedFarm {
  lat: number | null
  lng: number | null
}

interface TopCrop {
  crop: string
  profit_metric: number
}

interface TopCropsResponse {
  season: string
  station: string
  top_3_crops: TopCrop[]
}

export default function SmartSwapPage() {
  const router = useRouter()
  const [selectedFarm, setSelectedFarm] = useState<SelectedFarm | null>(null)
  const [data, setData] = useState<TopCropsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const handleSelectCrop = (cropName: string) => {
    try {
      if (typeof window === 'undefined') return
      localStorage.setItem('selectedCrop', cropName)
      router.push('/farm/sowing-advisory')
    } catch (e) {
      console.warn('Failed to store selected crop', e)
    }
  }

  useEffect(() => {
    if (typeof window === 'undefined') return

    const run = async () => {
      try {
        setLoading(true)
        setError(null)

        const raw = localStorage.getItem('selectedFarm')
        if (!raw) {
          setError('No selected farm found. Please go back and verify your farm first.')
          return
        }

        const parsed = JSON.parse(raw) as {
          lat: number | null
          lng: number | null
        }

        if (!parsed.lat || !parsed.lng) {
          setError('Missing coordinates for selected farm.')
          return
        }

        setSelectedFarm({
          lat: parsed.lat ?? null,
          lng: parsed.lng ?? null,
        })

        const url = new URL('https://jalniti-backend-farmer.onrender.com/api/crop/top-crops')
        url.searchParams.set('latitude', String(parsed.lat))
        url.searchParams.set('longitude', String(parsed.lng))

        const res = await fetch(url.toString())
        if (!res.ok) {
          const text = await res.text()
          throw new Error(`Backend error ${res.status}: ${text}`)
        }

        const json: any = await res.json()
        console.log('Top crops API response', json)

        const top: TopCropsResponse = {
          season: json.season ?? '—',
          station: json.station ?? '—',
          top_3_crops: Array.isArray(json.top_3_crops) ? json.top_3_crops : [],
        }

        setData(top)
      } catch (e: any) {
        setError(e?.message || 'Failed to load crop options')
      } finally {
        setLoading(false)
      }
    }

    run()
  }, [])

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center">
        <p className="text-gray-300">Loading crop options…</p>
      </section>
    )
  }

  if (error || !selectedFarm) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center text-red-300">
          <p>{error || 'No crop options available.'}</p>
        </div>
      </section>
    )
  }

  if (!data || !data.top_3_crops.length) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center text-gray-200">
          <p>No crop options returned from the server for this location.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        <Card glow="green">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Smart Swap & Profit Per Drop</h2>
          <p className="text-gray-300 mb-4">
            Better crop options based on your location.
          </p>

          <div className="mb-4 text-sm text-gray-300 flex flex-wrap gap-4">
            <span>
              <span className="text-gray-400">Season:</span>{' '}
              <span className="font-semibold capitalize">{data.season}</span>
            </span>
            <span>
              <span className="text-gray-400">Station:</span>{' '}
              <span className="font-semibold capitalize">{data.station}</span>
            </span>
          </div>

          <div className="space-y-3">
            {data.top_3_crops.map((item, idx) => (
              <div
                key={item.crop + idx}
                className="p-4 rounded-xl bg-navy-dark border border-navy-dark space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-gray-400">Option {idx + 1}</div>
                    <div className="text-lg font-semibold capitalize">{item.crop}</div>
                  </div>
                  <div className="text-right text-sm text-gray-200">
                    <div className="text-gray-400">Profit metric</div>
                    <div className="font-semibold">{item.profit_metric.toFixed(3)}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectCrop(item.crop)}
                  className="btn-primary w-full text-sm mt-1"
                >
                  Select this crop & see sowing advisory
                </button>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-gray-400">
            Higher profit metric means better profitability per unit of water and cost.
          </p>
        </Card>
      </div>
    </section>
  )
}
