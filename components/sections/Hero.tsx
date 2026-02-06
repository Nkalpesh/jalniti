'use client'

import { CheckCircle, User, Building2 } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

interface HeroProps {
  onGetStarted: () => void
  onAdminReports: () => void
}

export default function Hero({ onGetStarted, onAdminReports }: HeroProps) {
  const credibilityBadges = [
    { name: 'FAO-56', desc: 'Crop Water Model' },
    { name: 'NASA', desc: 'Terrain Data' },
    { name: 'CGWB', desc: 'Groundwater' },
    { name: 'IMD', desc: 'Weather' },
  ]

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full space-y-8">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-2">
            <span className="text-water-blue">Jal</span>
            <span className="text-agri-green">Niti</span>
          </h1>
          <p className="text-gray-400 text-sm">Groundwater Solvency Platform</p>
        </div>

        {/* Main Message */}
        <Card glow="blue" className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            Turn invisible groundwater into a visible wallet.
          </h2>
          <p className="text-gray-300 text-lg md:text-xl mb-6 leading-relaxed">
            Know how much water you have BEFORE sowing. 
            Prevent crop failure and borewell collapse.
          </p>

          {/* Role selection */}
          <div className="space-y-3">
            <Button onClick={onGetStarted} fullWidth size="lg" className="flex items-center justify-center gap-2">
              <User className="w-5 h-5" />
              I'm a Farmer — Add a Farm
            </Button>
            <button
              onClick={onAdminReports}
              className="w-full py-4 px-6 rounded-xl border-2 border-navy-dark bg-navy-dark/50 hover:bg-navy-dark text-gray-200 font-semibold text-lg transition-all flex items-center justify-center gap-2"
            >
              <Building2 className="w-5 h-5" />
              Gram Panchayat / Municipal Corporation / Krishi Kendra — View Reports
            </button>
          </div>
        </Card>

        {/* Credibility Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {credibilityBadges.map((badge) => (
            <Card key={badge.name} className="text-center py-4">
              <div className="flex items-center justify-center mb-2">
                <CheckCircle className="w-5 h-5 text-agri-green" />
              </div>
              <div className="font-bold text-lg">{badge.name}</div>
              <div className="text-xs text-gray-400 mt-1">{badge.desc}</div>
            </Card>
          ))}
        </div>

        {/* Trust Message */}
        <p className="text-center text-gray-400 text-sm">
          Powered by government data sources • No login required • Free to use
        </p>
      </div>
    </section>
  )
}
