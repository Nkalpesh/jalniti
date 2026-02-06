'use client'

import { useMemo } from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js'
import { Pie, Bar } from 'react-chartjs-2'
import { ArrowLeft } from 'lucide-react'
import Card from '@/components/ui/Card'
import type { OneYearGWData } from '@/lib/reportData'

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend)

const CHART_COLORS = {
  primary: '#2FA4FF',
  secondary: '#F5A623',
  tertiary: '#8B5CF6',
  success: '#8BCF9E',
  warning: '#E5533D',
  info: '#06B6D4',
}

interface OneYearReportProps {
  data: OneYearGWData
  onBack: () => void
}

export default function OneYearReport({ data, onBack }: OneYearReportProps) {
  const locationName = data.locationName || 'Location'
  const category = (data.category?.total || 'safe').toUpperCase()
  const stage = data.stageOfExtraction?.total ?? 0
  const totalAvail = data.totalGWAvailability?.total ?? 0
  const futureUse = data.availabilityForFutureUse?.total ?? 0
  const rechargeTotal = data.rechargeData?.total?.total ?? 0
  const draftTotal = data.draftData?.total?.total ?? 0

  const rechargeChartData = useMemo(() => ({
    labels: [
      'Rainfall',
      'Surface Irrigation Return',
      'GW Irrigation Return',
      'Water Bodies',
      'Artificial Structures',
    ],
    datasets: [
      {
        data: [
          Number((data.rechargeData?.rainfall?.total ?? 0).toFixed(2)),
          Number((data.rechargeData?.surface_irrigation?.total ?? 0).toFixed(2)),
          Number((data.rechargeData?.gw_irrigation?.total ?? 0).toFixed(2)),
          Number((data.rechargeData?.water_body?.total ?? 0).toFixed(2)),
          Number((data.rechargeData?.artificial_structure?.total ?? 0).toFixed(2)),
        ],
        backgroundColor: [
          CHART_COLORS.primary,
          CHART_COLORS.secondary,
          CHART_COLORS.tertiary,
          CHART_COLORS.success,
          CHART_COLORS.info,
        ],
        hoverOffset: 4,
      },
    ],
  }), [data.rechargeData])

  const draftChartData = useMemo(() => ({
    labels: ['Agriculture', 'Domestic', 'Industry'],
    datasets: [
      {
        data: [
          Number((data.draftData?.agriculture?.total ?? 0).toFixed(2)),
          Number((data.draftData?.domestic?.total ?? 0).toFixed(2)),
          Number((data.draftData?.industry?.total ?? 0).toFixed(2)),
        ],
        backgroundColor: [CHART_COLORS.primary, CHART_COLORS.secondary, CHART_COLORS.warning],
        hoverOffset: 4,
      },
    ],
  }), [data.draftData])

  const balanceChartData = useMemo(() => ({
    labels: ['Total Recharge', 'Total Draft'],
    datasets: [
      {
        label: 'Volume (MCM)',
        data: [Number(rechargeTotal.toFixed(2)), Number(draftTotal.toFixed(2))],
        backgroundColor: [CHART_COLORS.success, CHART_COLORS.warning],
        borderColor: [CHART_COLORS.success, CHART_COLORS.warning],
        borderWidth: 1,
      },
    ],
  }), [rechargeTotal, draftTotal])

  const chartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    color: '#E5E7EB',
    plugins: {
      legend: { position: 'bottom' as const, labels: { color: '#E5E7EB', font: { size: 12 } } },
      tooltip: {
        callbacks: {
          label: (ctx: { parsed?: number; label?: string }) =>
            `${ctx.label}: ${ctx.parsed != null ? ctx.parsed.toFixed(2) : 0} MCM`,
        },
      },
    },
  }), [])

  const barOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx: any) =>
            `${ctx.dataset?.label ?? ''}: ${ctx.parsed?.y != null ? ctx.parsed.y.toFixed(2) : 0} MCM`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: { display: true, text: 'Volume (MCM)', color: '#E5E7EB' },
        ticks: { color: '#E5E7EB' },
        grid: { color: 'rgba(255,255,255,0.05)' },
      },
      x: {
        ticks: { color: '#E5E7EB' },
        grid: { color: 'rgba(255,255,255,0.05)' },
      },
    },
  }), [])

  const isSafe = category === 'SAFE'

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

        <header className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-water-blue">
            Groundwater Status: {locationName}
          </h1>
        </header>

        {/* Executive Summary */}
        <Card className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-water-blue">Executive Summary</h2>
          <p className="text-gray-300 leading-relaxed">
            The groundwater situation in <strong>{locationName}</strong> is currently in a{' '}
            <strong className={isSafe ? 'text-agri-green' : 'text-warning-red'}>{category}</strong>{' '}
            category. This means the region has sufficient groundwater resources, and the amount of
            water being used is less than what&apos;s naturally replenished, indicating a healthy
            and sustainable groundwater environment.
          </p>
          <p className="mt-3 text-sm text-gray-400">
            <strong>Note:</strong> Detailed groundwater level data (e.g. depth to water table) may
            not be available. This analysis focuses on water balance: recharge and draft.
          </p>
        </Card>

        {/* Key Insights */}
        <Card className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-water-blue">Key Insights</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>
              <strong>Stage of extraction:</strong> About <strong>{stage.toFixed(1)}%</strong> of
              total available groundwater is being extracted.
            </li>
            <li>
              <strong>Recharge:</strong> Major sources are surface irrigation return and rainfall
              infiltration.
            </li>
            <li>
              <strong>Draft:</strong> Most extraction is for agriculture; domestic and industry
              account for the rest.
            </li>
            <li>
              <strong>Available for future use:</strong> {futureUse.toFixed(2)} MCM (Million Cubic
              Meters).
            </li>
          </ul>
        </Card>

        {/* Status cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <h3 className="text-lg font-semibold mb-3 text-water-blue">Current Groundwater Status</h3>
            <p className="text-lg mb-2">
              <span className="text-gray-400">Overall Category:</span>{' '}
              <span
                className={`font-bold text-2xl ${isSafe ? 'text-agri-green' : 'text-warning-red'}`}
              >
                {category}
              </span>
            </p>
            <p className="text-lg">
              <span className="text-gray-400">Stage of Extraction:</span>{' '}
              <span className="font-bold text-2xl text-water-blue">{stage.toFixed(1)}%</span>
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold mb-3 text-water-blue">Groundwater Availability</h3>
            <p className="text-lg mb-2">
              <span className="text-gray-400">Total Available:</span>{' '}
              <span className="font-bold text-2xl text-agri-green">
                {totalAvail.toFixed(2)} MCM
              </span>
            </p>
            <p className="text-lg">
              <span className="text-gray-400">Available for Future Use:</span>{' '}
              <span className="font-bold text-2xl text-water-blue">
                {futureUse.toFixed(2)} MCM
              </span>
            </p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          <Card>
            <h3 className="text-lg font-semibold mb-4 text-center text-water-blue">
              How Groundwater is Replenished (Recharge)
            </h3>
            <div className="relative h-64 md:h-80">
              <Pie data={rechargeChartData} options={chartOptions} />
            </div>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold mb-4 text-center text-water-blue">
              How Groundwater is Used (Draft)
            </h3>
            <div className="relative h-64 md:h-80">
              <Pie data={draftChartData} options={chartOptions} />
            </div>
          </Card>
          <Card className="lg:col-span-2 xl:col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-center text-water-blue">
              Recharge vs Draft
            </h3>
            <div className="relative h-64 md:h-80">
              <Bar data={balanceChartData} options={barOptions} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
