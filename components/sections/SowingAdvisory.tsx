'use client'

import { Calendar, CloudRain, Sun, CheckCircle2, Thermometer, Droplets } from 'lucide-react'
import Card from '@/components/ui/Card'
import StatusBadge from '@/components/ui/StatusBadge'

interface SowingDay {
  date: string // YYYY-MM-DD format
  rain_mm: number
  rain_prob: number // percentage
  reasons: string[]
  score: number
  soil_moisture: number
  soil_temp: number
}

interface SowingAdvisoryProps {
  top_3_days: SowingDay[]
}

export default function SowingAdvisory({ top_3_days }: SowingAdvisoryProps) {
  // Format date to readable format
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }
    return date.toLocaleDateString('en-US', options)
  }

  // Get day name
  const getDayName = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { weekday: 'long' })
  }

  // Get status message based on index (position in top 3)
  const getStatusMessage = (index: number) => {
    if (index === 0) {
      return { message: 'Safe', status: 'safe' as const }
    } else if (index === 1) {
      return { message: 'Good', status: 'safe' as const }
    } else {
      return { message: 'Acceptable', status: 'safe' as const }
    }
  }

  // Get best day (first in list)
  const bestDay = top_3_days.length > 0 ? top_3_days[0] : null

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full space-y-6">
        <Card glow="blue">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-6 h-6 text-water-blue" />
            <h2 className="text-2xl md:text-3xl font-bold">
              Sowing Advisory
            </h2>
          </div>
          <p className="text-gray-300 mb-6">
            Top 3 best days to sow based on soil conditions and weather
          </p>

          {/* Best Sowing Date */}
          {bestDay && (
            <div className="p-4 rounded-xl bg-agri-green/10 border-2 border-agri-green mb-6">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <Sun className="w-5 h-5 text-agri-green" />
                  <span className="font-semibold">Best Sowing Date</span>
                </div>
                <StatusBadge status="safe" icon={<CheckCircle2 className="w-4 h-4" />}>
                  Safe
                </StatusBadge>
              </div>
              <div className="text-2xl font-bold text-agri-green ml-8">
                {formatDate(bestDay.date)}
              </div>
              <p className="text-sm text-gray-300 ml-8 mt-1">
                {getDayName(bestDay.date)}
              </p>
            </div>
          )}

          {/* Top 3 Days */}
          <div className="space-y-3">
            <h3 className="font-semibold mb-3">Top 3 Recommended Days</h3>
            {top_3_days.map((day, index) => (
              <div
                key={day.date}
                className={`p-4 rounded-xl border-2 ${
                  index === 0
                    ? 'bg-agri-green/10 border-agri-green'
                    : 'bg-navy-dark border-navy-dark'
                }`}
              >
                {/* Date and Status Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {index === 0 ? (
                      <CheckCircle2 className="w-5 h-5 text-agri-green" />
                    ) : (
                      <Calendar className="w-5 h-5 text-water-blue" />
                    )}
                    <div>
                      <div className="font-semibold text-lg">{formatDate(day.date)}</div>
                      <div className="text-sm text-gray-400">{getDayName(day.date)}</div>
                    </div>
                  </div>
                  <StatusBadge status={getStatusMessage(index).status}>
                    {getStatusMessage(index).message}
                  </StatusBadge>
                </div>

                {/* Weather & Soil Data */}
                <div className="grid grid-cols-3 gap-3 mb-3 text-sm">
                  <div className="p-2 rounded-lg bg-navy-dark/50">
                    <div className="flex items-center gap-1 text-gray-400 mb-1">
                      <CloudRain className="w-4 h-4" />
                      <span>Rain</span>
                    </div>
                    <div className="font-semibold">{day.rain_mm} mm</div>
                    <div className="text-xs text-gray-500">{day.rain_prob}% prob</div>
                  </div>
                  <div className="p-2 rounded-lg bg-navy-dark/50">
                    <div className="flex items-center gap-1 text-gray-400 mb-1">
                      <Thermometer className="w-4 h-4" />
                      <span>Soil Temp</span>
                    </div>
                    <div className="font-semibold">{day.soil_temp.toFixed(1)}°C</div>
                  </div>
                  <div className="p-2 rounded-lg bg-navy-dark/50">
                    <div className="flex items-center gap-1 text-gray-400 mb-1">
                      <Droplets className="w-4 h-4" />
                      <span>Moisture</span>
                    </div>
                    <div className="font-semibold">{(day.soil_moisture * 100).toFixed(1)}%</div>
                  </div>
                </div>

                {/* Reasons */}
                <div className="mt-3 pt-3 border-t border-navy-dark">
                  <div className="text-xs text-gray-400 mb-2 font-medium">Why this day is good:</div>
                  <ul className="space-y-1">
                    {day.reasons.map((reason, reasonIndex) => (
                      <li key={reasonIndex} className="flex items-start gap-2 text-sm text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-agri-green flex-shrink-0 mt-0.5" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-navy-dark border border-navy-dark">
            <p className="text-sm text-gray-300">
              <strong>Tip:</strong> Days are ranked based on soil temperature, moisture levels, 
              rainfall probability, and weather conditions. Choose the day marked "Safe" 
              for optimal sowing conditions.
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}
