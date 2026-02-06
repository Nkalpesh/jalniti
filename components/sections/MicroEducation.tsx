'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, CheckCircle2, Droplets, TrendingUp, Shield } from 'lucide-react'
import Card from '@/components/ui/Card'

interface Step {
  number: number
  title: string
  description: string
  icon: React.ReactNode
}

export default function MicroEducation() {
  const [isExpanded, setIsExpanded] = useState(false)

  const steps: Step[] = [
    {
      number: 1,
      title: 'Verify Land',
      description: 'We match your farm location with government land records (Bhulekh) to confirm boundaries.',
      icon: <CheckCircle2 className="w-6 h-6" />,
    },
    {
      number: 2,
      title: 'Analyze Aquifer',
      description: 'Using soil data (Bhukosh) and groundwater depth (CGWB/GRACE), we understand your water source.',
      icon: <Droplets className="w-6 h-6" />,
    },
    {
      number: 3,
      title: 'Budget Water',
      description: 'We calculate available water using terrain (NASA DEM), rainfall (IMD), and recharge patterns.',
      icon: <TrendingUp className="w-6 h-6" />,
    },
    {
      number: 4,
      title: 'Prevent Failure',
      description: 'By matching crop water needs (FAO-56) with available water, we prevent crop failure before sowing.',
      icon: <Shield className="w-6 h-6" />,
    },
  ]

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full">
        <Card>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between text-left"
          >
            <h2 className="text-xl md:text-2xl font-bold">
              How JalNiti Works
            </h2>
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>

          {isExpanded && (
            <div className="mt-6 space-y-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="p-4 rounded-xl bg-navy-dark border border-navy-dark"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-water-blue/20 flex items-center justify-center text-water-blue font-bold">
                      {step.number}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="text-water-blue">{step.icon}</div>
                        <h3 className="font-semibold text-lg">{step.title}</h3>
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <div className="mt-6 p-4 rounded-xl bg-navy-dark border border-navy-dark">
                <p className="text-sm text-gray-400 leading-relaxed">
                  <strong>Data Sources:</strong> JalNiti uses publicly available government 
                  and scientific data sources. No personal data is stored. All analysis is 
                  done in real-time based on your farm location.
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </section>
  )
}
