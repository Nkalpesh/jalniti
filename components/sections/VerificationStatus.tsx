'use client'

import { CheckCircle2, Loader2 } from 'lucide-react'
import Card from '@/components/ui/Card'

interface VerificationItem {
  id: string
  label: string
  description: string
  status: 'pending' | 'verified'
}

interface VerificationStatusProps {
  items: VerificationItem[]
}

export default function VerificationStatus({ items }: VerificationStatusProps) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full">
        <Card glow="blue">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Verifying Your Farm
          </h2>
          <p className="text-gray-300 mb-6">
            We're checking government databases to understand your land.
          </p>

          <div className="space-y-4">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="flex items-start gap-4 p-4 rounded-xl bg-navy-dark border border-navy-dark"
              >
                <div className="flex-shrink-0 mt-1">
                  {item.status === 'verified' ? (
                    <CheckCircle2 className="w-6 h-6 text-agri-green" />
                  ) : (
                    <Loader2 className="w-6 h-6 text-water-blue animate-spin" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-lg mb-1">{item.label}</div>
                  <div className="text-sm text-gray-400">{item.description}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}
