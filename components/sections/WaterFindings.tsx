'use client'

import { Droplets, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react'
import Card from '@/components/ui/Card'
import StatusBadge from '@/components/ui/StatusBadge'

type RiskLevel = 'safe' | 'warning' | 'danger'

interface WaterFindingsData {
  aquiferType: string
  totalGroundwaterLitres: number
  riskLevel: RiskLevel
}

interface WaterFindingsProps {
  data: WaterFindingsData
}

export default function WaterFindings({ data }: WaterFindingsProps) {
  const riskConfig: Record<RiskLevel, { icon: JSX.Element; label: string }> = {
    safe: { icon: <CheckCircle className="w-5 h-5" />, label: 'Safe' },
    warning: { icon: <AlertTriangle className="w-5 h-5" />, label: 'Caution' },
    danger: { icon: <AlertTriangle className="w-5 h-5" />, label: 'Risk' },
  }

  const totalMl = data.totalGroundwaterLitres / 1_000_000

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full">
        <Card glow={data.riskLevel === 'safe' ? 'green' : data.riskLevel === 'danger' ? 'red' : 'yellow'}>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            What We Found Under Your Land
          </h2>
          <p className="text-gray-300 mb-6 text-lg">
            मेरे खेत के नीचे पानी है या नहीं?
          </p>

          <div className="space-y-5">
            {/* Aquifer Type */}
            <div className="p-4 rounded-xl bg-navy-dark border border-navy-dark">
              <div className="flex items-center gap-3 mb-2">
                <Droplets className="w-5 h-5 text-water-blue" />
                <span className="font-semibold">Aquifer Type</span>
              </div>
              <p className="text-gray-300 ml-8">{data.aquiferType}</p>
            </div>

            {/* Total Groundwater */}
            <div className="p-4 rounded-xl bg-navy-dark border border-navy-dark">
              <div className="flex items-center gap-3 mb-2">
                <TrendingDown className="w-5 h-5 text-water-blue" />
                <span className="font-semibold">Total Groundwater Available</span>
              </div>
              <p className="text-gray-300 ml-8">
                {totalMl.toFixed(2)} million litres ({data.totalGroundwaterLitres.toLocaleString()} L)
              </p>
            </div>

            {/* Risk Level */}
            <div className="p-4 rounded-xl bg-navy-dark border border-navy-dark">
              <div className="flex items-center gap-3 mb-2">
                <span className="font-semibold">Overall Risk</span>
              </div>
              <div className="ml-8">
                <StatusBadge status={data.riskLevel} icon={riskConfig[data.riskLevel].icon}>
                  {riskConfig[data.riskLevel].label}
                </StatusBadge>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
