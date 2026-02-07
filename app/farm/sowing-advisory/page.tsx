'use client'

import { useEffect, useState } from 'react'
import SowingAdvisory from '@/components/sections/SowingAdvisory'

interface SelectedFarm {
  lat: number | null
  lng: number | null
}

interface SowingDay {
  date: string
  rain_mm: number
  rain_prob: number
  reasons: string[]
  score: number
  soil_moisture: number
  soil_temp: number
}

export default function SowingAdvisoryPage() {
  const [selectedFarm, setSelectedFarm] = useState<SelectedFarm | null>(null)
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null)
  const [days, setDays] = useState<SowingDay[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const run = async () => {
      try {
        setLoading(true)
        setError(null)

        const farmRaw = localStorage.getItem('selectedFarm')
        if (!farmRaw) {
          setError('No selected farm found. Please go back and verify your farm first.')
          return
        }

        const farmParsed = JSON.parse(farmRaw) as SelectedFarm
        if (!farmParsed.lat || !farmParsed.lng) {
          setError('Missing coordinates for selected farm.')
          return
        }

        setSelectedFarm(farmParsed)

        const cropRaw = localStorage.getItem('selectedCrop')
        if (!cropRaw) {
          setError('No crop selected. Please choose a crop in Smart Swap first.')
          return
        }

        setSelectedCrop(cropRaw)

        const url = new URL('https://jalniti-backend-farmer.onrender.com/api/sowing/best-sowing-day')
        url.searchParams.set('lat', String(farmParsed.lat))
        url.searchParams.set('lon', String(farmParsed.lng))
        url.searchParams.set('crop', cropRaw)

        const res = await fetch(url.toString())
        if (!res.ok) {
          const text = await res.text()

          const lower = text.toLowerCase()
          if (lower.includes('crop not found')) {
            throw new Error(
              'Sowing advisory is not available for this crop yet. Please pick another crop.'
            )
          }

          throw new Error('Unable to load sowing advisory. Please try again later.')
        }

        const json: any = await res.json()
        console.log('Sowing advisory API response', json)

        const top3: SowingDay[] = Array.isArray(json.top_3_days)
          ? json.top_3_days
          : []

        if (!top3.length) {
          setError('No sowing advisory data returned for this crop and location.')
          return
        }

        setDays(top3)
      } catch (e: any) {
        setError(e?.message || 'Failed to load sowing advisory')
      } finally {
        setLoading(false)
      }
    }

    run()
  }, [])

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center">
        <p className="text-gray-300">Loading sowing advisory…</p>
      </section>
    )
  }

  if (error || !selectedFarm || !selectedCrop || !days) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center text-red-300">
          <p>{error || 'No sowing advisory data available.'}</p>
        </div>
      </section>
    )
  }

  return <SowingAdvisory top_3_days={days} />
}
