'use client'

import { CheckCircle2, AlertTriangle, TrendingUp } from 'lucide-react'
import Card from '@/components/ui/Card'
import StatusBadge from '@/components/ui/StatusBadge'

interface CropOption {
  name: string
  waterNeed: number // mm
  profitPerLiter: number // ₹ per liter
  status: 'safe' | 'warning' | 'danger'
  isRecommended: boolean
}

interface SmartSwapProps {
  crops: CropOption[]
  availableWater: number
}

export default function SmartSwap({ crops, availableWater }: SmartSwapProps) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full space-y-6">
        <Card glow="green">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-6 h-6 text-agri-green" />
            <h2 className="text-2xl md:text-3xl font-bold">
              Smart Swap & Profit Per Drop
            </h2>
          </div>
          <p className="text-gray-300 mb-6">
            Better crop options that match your water budget
          </p>

          {/* Crop Comparison Table */}
          <div className="space-y-3">
            {crops.map((crop, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl border-2 transition-all ${
                  crop.isRecommended
                    ? 'bg-agri-green/10 border-agri-green'
                    : 'bg-navy-dark border-navy-dark'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {crop.isRecommended && (
                      <CheckCircle2 className="w-5 h-5 text-agri-green flex-shrink-0" />
                    )}
                    <div>
                      <h3 className="font-bold text-lg">{crop.name}</h3>
                      {crop.isRecommended && (
                        <span className="text-xs text-agri-green font-medium">
                          RECOMMENDED
                        </span>
                      )}
                    </div>
                  </div>
                  <StatusBadge status={crop.status}>
                    {crop.status === 'safe' ? 'SAFE' : crop.status === 'warning' ? 'CAUTION' : 'RISK'}
                  </StatusBadge>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-gray-400 mb-1">Water Need</div>
                    <div className="font-semibold">{crop.waterNeed} mm</div>
                    {crop.waterNeed <= availableWater ? (
                      <div className="text-xs text-agri-green mt-1">✓ Within budget</div>
                    ) : (
                      <div className="text-xs text-warning-red mt-1">
                        Needs {crop.waterNeed - availableWater} mm more
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="text-gray-400 mb-1">₹ / Liter</div>
                    <div className="font-semibold">₹{crop.profitPerLiter.toFixed(2)}</div>
                    <div className="text-xs text-gray-500 mt-1">Profit efficiency</div>
                  </div>
                  <div>
                    <div className="text-gray-400 mb-1">Status</div>
                    <div className="font-semibold">
                      {crop.waterNeed <= availableWater ? 'Viable' : 'Not Viable'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-navy-dark border border-navy-dark">
            <p className="text-sm text-gray-300">
              <strong>How to read:</strong> Choose crops marked "SAFE" that fit within your 
              water budget. Higher ₹/Liter means better profit efficiency per unit of water used.
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}
