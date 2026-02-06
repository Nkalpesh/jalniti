'use client'

import { useMemo } from 'react'
import {
  Chart as ChartJS,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Chart } from 'react-chartjs-2'

import { ArrowLeft } from 'lucide-react'
import Card from '@/components/ui/Card'
import type { MultiYearGWItem, ProcessedMultiYearRow } from '@/lib/reportData'

ChartJS.register(
  BarController,
  LineController,
  BarElement,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  Filler
)

interface MultiYearReportProps {
  rawData: MultiYearGWItem[]
  locationName?: string
  onBack: () => void
}

export default function MultiYearReport({
  rawData,
  locationName = 'Shirol',
  onBack,
}: MultiYearReportProps) {
  const processedData: ProcessedMultiYearRow[] = useMemo(
    () =>
      rawData.map((item) => {
        const recharge = item.data.recharge?.total?.total ?? 0
        const draft = item.data.draft?.total?.total ?? 0
        return {
          year: item.year,
          rainfall: item.data.rainfall ?? 0,
          recharge,
          draft,
          netAvailability: recharge - draft,
          category: item.data.category?.total ?? 'safe',
        }
      }),
    [rawData]
  )

  const chartData = useMemo(() => {
    const years = processedData.map((r) => r.year)
    return {
      labels: years,
      datasets: [
        {
          type: 'bar' as const,
          label: 'Recharge (units)',
          data: processedData.map((r) => r.recharge),
          backgroundColor: 'rgba(47, 164, 255, 0.8)',
          borderColor: '#2FA4FF',
          borderWidth: 1,
        },
        {
          type: 'bar' as const,
          label: 'Draft (units)',
          data: processedData.map((r) => r.draft),
          backgroundColor: 'rgba(229, 83, 61, 0.8)',
          borderColor: '#E5533D',
          borderWidth: 1,
        },
        {
          type: 'line' as const,
          label: 'Net Availability (units)',
          data: processedData.map((r) => r.netAvailability),
          backgroundColor: 'rgba(139, 207, 158, 0.2)',
          borderColor: '#8BCF9E',
          borderWidth: 2,
          fill: true,
          tension: 0.3,
        },
      ],
    }
  }, [processedData])

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#E5E7EB' } },
        tooltip: {
          callbacks: {
            label: (ctx: any) =>
              `${ctx.dataset?.label ?? ''}: ${((ctx.parsed?.y ?? null) !== null ? ctx.parsed.y : (ctx.raw ?? 0)).toFixed(2)}`,
          },
        },
      },
      scales: {
        x: {
          ticks: { color: '#E5E7EB' },
          grid: { color: 'rgba(255,255,255,0.05)' },
        },
        y: {
          beginAtZero: true,
          ticks: { color: '#E5E7EB' },
          grid: { color: 'rgba(255,255,255,0.05)' },
        },
      },
    }),
    []
  )

  return (
    <div className="min-h-screen px-4 py-8 pb-24">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to report type
        </button>

        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-water-blue mb-2">
            Groundwater Analysis for {locationName}
          </h1>
          <p className="text-gray-400">
            Year-wise status and outlook for Gram Panchayat / Municipal Corporation / Krishi Kendra
          </p>
        </header>

        {/* Executive Summary */}
        <Card className="mb-8">
          <h2 className="text-xl font-bold text-gray-200 mb-4">Executive Summary</h2>
          <p className="text-gray-300 mb-4">
            The groundwater situation in <strong>{locationName}</strong> has been consistently
            &quot;safe&quot; over the observed years, indicating a sustainable balance between
            recharge and draft. The overall net availability of groundwater has remained stable and
            healthy.
          </p>
          <p className="text-gray-300">
            <strong>Key takeaway:</strong> {locationName} maintains a robust groundwater supply,
            significantly more than what is being extracted.
          </p>
        </Card>

        {/* Understanding */}
        <Card className="mb-8">
          <h2 className="text-xl font-bold text-gray-200 mb-4">Understanding Groundwater Status</h2>
          <p className="text-gray-300 mb-2">
            <strong>Recharge</strong> is the amount of water that replenishes underground reservoirs
            (rainfall, irrigation return, etc.). <strong>Draft</strong> is the amount pumped out for
            farming, domestic, and industry. The difference gives <strong>Net Availability</strong>
            . Category &quot;Safe&quot; means recharge is significantly more than draft.
          </p>
        </Card>

        {/* Year-wise table */}
        <Card className="mb-8 overflow-hidden">
          <h2 className="text-xl font-bold text-gray-200 mb-4">Year-wise Trend</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-navy-dark">
              <thead className="bg-navy-dark">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Year
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Rainfall (units)
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Recharge (units)
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Draft (units)
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Net Availability (units)
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Category
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-dark">
                {processedData.map((row, i) => (
                  <tr key={i} className="bg-navy/50">
                    <td className="px-4 py-3 text-sm font-medium text-white">{row.year}</td>
                    <td className="px-4 py-3 text-sm text-gray-300">
                      {row.rainfall.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-300">
                      {row.recharge.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-300">
                      {row.draft.toFixed(2)}
                    </td>
                    <td
                      className={`px-4 py-3 text-sm font-semibold ${
                        row.netAvailability > 0 ? 'text-agri-green' : 'text-warning-red'
                      }`}
                    >
                      {row.netAvailability.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-300 capitalize">
                      {row.category}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-400 mt-4">
            <strong>Note:</strong> Units are consistent for recharge, draft, and rainfall.
          </p>
        </Card>

        {/* Visual trend */}
        <Card className="mb-8">
          <h3 className="text-lg font-semibold text-gray-200 mb-4">
            Visual Trend: Recharge, Draft &amp; Net Availability
          </h3>
          <div className="relative h-80">
            <Chart type="bar" data={chartData} options={chartOptions} />
          </div>
        </Card>

        {/* Prediction */}
        <Card className="mb-8">
          <h2 className="text-xl font-bold text-gray-200 mb-4">
            Prediction for Next Year (2025-26)
          </h2>
          <p className="text-gray-300 mb-4">
            Based on recent trends, {locationName}&apos;s groundwater situation is expected to
            remain stable.
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-1">
            <li>
              <strong>Expected Category:</strong> &quot;Safe&quot; for 2025-26.
            </li>
            <li>
              <strong>Expected Recharge:</strong> Around{' '}
              {processedData.length
                ? Math.round(
                    processedData.reduce((s, r) => s + r.recharge, 0) / processedData.length
                  ).toLocaleString()
                : '—'}{' '}
              units.
            </li>
            <li>
              <strong>Expected Draft:</strong> Around{' '}
              {processedData.length
                ? Math.round(
                    processedData.reduce((s, r) => s + r.draft, 0) / processedData.length
                  ).toLocaleString()
                : '—'}{' '}
              units.
            </li>
            <li>
              <strong>Expected Net Availability:</strong> Strong surplus likely to continue.
            </li>
          </ul>
        </Card>

        {/* Key Insights */}
        <Card>
          <h2 className="text-xl font-bold text-gray-200 mb-4">Key Insights</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Consistent &quot;Safe&quot; category over the observed years.</li>
            <li>Stable recharge and draft after recent years, leading to healthy net availability.</li>
            <li>Positive outlook for groundwater resources in the foreseeable future.</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
