'use client'

import { AlertTriangle, Droplets, TrendingDown, Calendar } from 'lucide-react'
import Card from '@/components/ui/Card'

interface InsolvencyExplanationProps {
  cropName: string
  waterDeficit: number
  rechargeDrop: number
  borewellRiskDays: number
}

export default function InsolvencyExplanation({
  cropName,
  waterDeficit,
  rechargeDrop,
  borewellRiskDays,
}: InsolvencyExplanationProps) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full">
        <Card glow="red">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-warning-red" />
            <h2 className="text-2xl md:text-3xl font-bold">
              Why This Crop May Fail
            </h2>
          </div>
          <p className="text-gray-300 mb-6 text-lg">
            Understanding the risk BEFORE sowing helps prevent loss.
          </p>

          <div className="space-y-4">
            {/* Water Deficit */}
            <div className="p-4 rounded-xl bg-navy-dark border border-warning-red/30">
              <div className="flex items-center gap-3 mb-2">
                <Droplets className="w-5 h-5 text-warning-red" />
                <span className="font-semibold">Water Shortage</span>
              </div>
              <p className="text-gray-300 ml-8">
                {cropName} needs <strong>{waterDeficit.toFixed(0)} mm more water</strong> than 
                what's available in your aquifer.
              </p>
            </div>

            {/* Recharge Drop */}
            <div className="p-4 rounded-xl bg-navy-dark border border-warning-red/30">
              <div className="flex items-center gap-3 mb-2">
                <TrendingDown className="w-5 h-5 text-warning-red" />
                <span className="font-semibold">Recharge Decline</span>
              </div>
              <p className="text-gray-300 ml-8">
                Groundwater recharge dropped by <strong>{rechargeDrop}%</strong> this year 
                compared to normal.
              </p>
            </div>

            {/* Borewell Risk */}
            <div className="p-4 rounded-xl bg-navy-dark border border-warning-red/30">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-5 h-5 text-warning-red" />
                <span className="font-semibold">Borewell Risk</span>
              </div>
              <p className="text-gray-300 ml-8">
                If you proceed, your borewell may dry up or collapse within 
                <strong> {borewellRiskDays} days</strong> of sowing.
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-warning-red/10 border border-warning-red/30">
            <p className="text-sm text-gray-300 leading-relaxed">
              <strong>Remember:</strong> This analysis is based on current groundwater levels 
              and recharge patterns. Choosing a water-efficient crop can prevent crop failure 
              and protect your investment.
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}
