'use client'

import { Droplets, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react'
import Card from '@/components/ui/Card'
import StatusBadge from '@/components/ui/StatusBadge'

interface WaterFindingsData {
  aquiferType: string
  groundwaterDepth: string
  rechargeStatus: 'normal' | 'below-normal'
  riskLevel: 'safe' | 'warning' | 'danger'
}

interface WaterFindingsProps {
  data: WaterFindingsData
}

export default function WaterFindings({ data }: WaterFindingsProps) {
  const riskConfig = {
    safe: { icon: <CheckCircle className="w-5 h-5" />, label: 'Safe' },
    warning: { icon: <AlertTriangle className="w-5 h-5" />, label: 'Caution' },
    danger: { icon: <AlertTriangle className="w-5 h-5" />, label: 'Risk' },
  }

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

            {/* Groundwater Depth */}
            <div className="p-4 rounded-xl bg-navy-dark border border-navy-dark">
              <div className="flex items-center gap-3 mb-2">
                <TrendingDown className="w-5 h-5 text-water-blue" />
                <span className="font-semibold">Groundwater Depth</span>
              </div>
              <p className="text-gray-300 ml-8">{data.groundwaterDepth}</p>
            </div>

            {/* Recharge Status */}
            <div className="p-4 rounded-xl bg-navy-dark border border-navy-dark">
              <div className="flex items-center gap-3 mb-2">
                <span className="font-semibold">Recharge Status</span>
              </div>
              <div className="ml-8">
                <StatusBadge
                  status={data.rechargeStatus === 'normal' ? 'safe' : 'warning'}
                  icon={data.rechargeStatus === 'normal' ? <CheckCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                >
                  {data.rechargeStatus === 'normal' ? 'Normal' : 'Below Normal'}
                </StatusBadge>
              </div>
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
