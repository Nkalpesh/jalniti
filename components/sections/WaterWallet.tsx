'use client'

import { Droplets, AlertCircle, CheckCircle2 } from 'lucide-react'
import Card from '@/components/ui/Card'
import StatusBadge from '@/components/ui/StatusBadge'

interface WaterWalletData {
  availableWater: number // in mm
  cropWaterRequirement: number // in mm
  cropName: string
  status: 'safe' | 'insolvent'
}

interface WaterWalletProps {
  data: WaterWalletData
}

export default function WaterWallet({ data }: WaterWalletProps) {
  const percentage = Math.min((data.availableWater / data.cropWaterRequirement) * 100, 100)
  const deficit = Math.max(data.cropWaterRequirement - data.availableWater, 0)
  
  // Convert mm to liters per acre (approximate: 1 mm = 10,000 liters per hectare, 1 acre ≈ 0.4 hectare)
  // Formula: 1 mm rainfall = 10,000 L/ha = 4,000 L/acre
  const litersPerAcre = Math.round(data.availableWater * 4000)

  const statusConfig = {
    safe: {
      icon: <CheckCircle2 className="w-5 h-5" />,
      label: 'SAFE',
      color: 'green',
      message: 'You have enough water for this crop.',
    },
    insolvent: {
      icon: <AlertCircle className="w-5 h-5" />,
      label: 'INSOLVENT',
      color: 'red',
      message: `You need ${deficit.toFixed(0)} mm more water.`,
    },
  }

  const config = statusConfig[data.status]

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full space-y-6">
        <Card glow={config.color as 'green' | 'red'}>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Your Water Wallet
          </h2>
          <p className="text-gray-300 mb-6">
            Available groundwater for your selected crop
          </p>

          {/* Water Tank Visual */}
          <div className="mb-6">
            <div className="relative w-full h-64 bg-navy-dark rounded-xl border-4 border-navy-dark overflow-hidden">
              {/* Water Level */}
              <div
                className={`absolute bottom-0 left-0 right-0 transition-all duration-1000 ${
                  data.status === 'safe' ? 'bg-water-blue' : 'bg-warning-red'
                }`}
                style={{ height: `${percentage}%` }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-bold">{data.availableWater.toFixed(0)}</div>
                    <div className="text-sm opacity-80">mm</div>
                  </div>
                </div>
              </div>
              
              {/* Water Ripple Effect */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-white/20 animate-pulse" />
            </div>
            
            {/* Conversion */}
            <p className="text-center text-gray-400 text-sm mt-2">
              ≈ {litersPerAcre.toLocaleString()} liters per acre
            </p>
          </div>

          {/* Crop Requirement */}
          <div className="p-4 rounded-xl bg-navy-dark border border-navy-dark">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300">Selected Crop:</span>
              <span className="font-semibold text-lg">{data.cropName}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Water Required:</span>
              <span className="font-semibold">{data.cropWaterRequirement.toFixed(0)} mm</span>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center justify-center">
            <StatusBadge status={data.status === 'insolvent' ? 'danger' : 'safe'} icon={config.icon}>
              {config.label} - {config.message}
            </StatusBadge>
          </div>
        </Card>
      </div>
    </section>
  )
}
