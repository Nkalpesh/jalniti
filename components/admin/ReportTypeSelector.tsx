'use client'

import { Calendar, CalendarRange, ArrowLeft } from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

interface ReportTypeSelectorProps {
  onSelectOneYear: () => void
  onSelectMultiYear: () => void
  onBack: () => void
}

export default function ReportTypeSelector({
  onSelectOneYear,
  onSelectMultiYear,
  onBack,
}: ReportTypeSelectorProps) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full space-y-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to JalNiti
        </button>

        <Card glow="blue">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Groundwater Reports
          </h2>
          <p className="text-gray-300 mb-6">
            For Gram Panchayat, Municipal Corporation, Krishi Kendra &amp; block-level use. Choose report type.
          </p>

          <div className="space-y-4">
            <button
              onClick={onSelectOneYear}
              className="w-full p-5 rounded-xl border-2 border-navy-dark bg-navy-dark/50 hover:border-water-blue hover:bg-water-blue/10 transition-all text-left flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-water-blue/20 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-water-blue" />
              </div>
              <div>
                <div className="font-bold text-lg">One Year Report</div>
                <div className="text-sm text-gray-400">
                  Current year status: recharge, draft, balance, category
                </div>
              </div>
            </button>

            <button
              onClick={onSelectMultiYear}
              className="w-full p-5 rounded-xl border-2 border-navy-dark bg-navy-dark/50 hover:border-water-blue hover:bg-water-blue/10 transition-all text-left flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-agri-green/20 flex items-center justify-center">
                <CalendarRange className="w-6 h-6 text-agri-green" />
              </div>
              <div>
                <div className="font-bold text-lg">Multi Year Report</div>
                <div className="text-sm text-gray-400">
                  Year-wise trend, table, and prediction
                </div>
              </div>
            </button>
          </div>
        </Card>
      </div>
    </section>
  )
}
