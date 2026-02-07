'use client'

import { Droplets, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react'
import Card from '@/components/ui/Card'
import StatusBadge from '@/components/ui/StatusBadge'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import WaterFindings from '@/components/sections/WaterFindings'

type RiskLevel = 'safe' | 'warning' | 'danger'

interface GwBalanceResponse {
  basis: {
    category: string
    farm_area_ares: number
    level_used: string
    lifecycle: string
    lithology_code: number
    taluka_area_sq_km: number
  }
  groundwater_available_litres: number
}

const LITHOLOGY_CLASSES: Record<number, string> = {
  0: 'Unknown / Mixed',
  1: 'Alluvium',
  2: 'Sandstone / Sedimentary (Gondwana / Vindhyan)',
  3: 'Limestone',
  4: 'Granite / Gneiss (Archaean hard rock)',
  5: 'Basalt (Deccan Trap)',
}

const mapCategoryToRisk = (category: string): RiskLevel => {
  const c = (category || '').toLowerCase()
  if (c.includes('safe') || c.includes('normal')) return 'safe'
  if (c.includes('semi') || c.includes('caution') || c.includes('warning')) return 'warning'
  return 'danger'
}

export default function FarmVerifyPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<{
    aquiferType: string
    totalGroundwaterLitres: number
    riskLevel: RiskLevel
  } | null>(null)

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true)
        setError(null)

        const raw = typeof window !== 'undefined' ? localStorage.getItem('selectedFarm') : null
        if (!raw) {
          setError('No selected farm found. Please go back and select a plot.')
          return
        }

        const selected = JSON.parse(raw) as {
          lat: number | null
          lng: number | null
          totalArea: number
        }

        if (!selected.lat || !selected.lng) {
          setError('Missing coordinates for selected farm.')
          return
        }

        const body = {
          latitude: selected.lat,
          longitude: selected.lng,
          farm_area_ares: selected.totalArea ?? 0,
        }

        const res = await fetch('https://jalniti-backend-farmer.onrender.com/api/balance/gw-balance', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })

        if (!res.ok) {
          const text = await res.text()
          throw new Error(`Backend error ${res.status}: ${text}`)
        }

        const json = (await res.json()) as GwBalanceResponse

        const lithologyCode = json.basis?.lithology_code ?? 0
        const aquiferType = LITHOLOGY_CLASSES[lithologyCode] ?? LITHOLOGY_CLASSES[0]
        const totalGroundwaterLitres = json.groundwater_available_litres ?? 0
        const riskLevel = mapCategoryToRisk(json.basis?.category ?? '')

        // Persist groundwater volume for Water Wallet step
        try {
          if (typeof window !== 'undefined') {
            localStorage.setItem(
              'gwBalance',
              JSON.stringify({ groundwaterLitres: totalGroundwaterLitres })
            )
          }
        } catch {
          // non-fatal if localStorage is unavailable
        }

        setData({ aquiferType, totalGroundwaterLitres, riskLevel })
      } catch (e: any) {
        setError(e?.message || 'Failed to load groundwater balance')
      } finally {
        setLoading(false)
      }
    }

    run()
  }, [])

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center">
        <p className="text-gray-300">Loading groundwater information…</p>
      </section>
    )
  }

  if (error || !data) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center text-red-300">
          <p>{error || 'No data available.'}</p>
        </div>
      </section>
    )
  }

  return (
    <div className="pb-24">
      <WaterFindings data={data} />
      <div className="fixed bottom-8 left-0 right-0 px-4 flex justify-center z-10">
        <button
          onClick={() => router.push('/farm/water-wallet')}
          className="btn-primary w-full max-w-xl"
        >
          Continue to Water Wallet
        </button>
      </div>
    </div>
  )
}