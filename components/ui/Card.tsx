import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  glow?: 'green' | 'blue' | 'red' | 'yellow' | 'none'
}

export default function Card({ children, className = '', glow = 'none' }: CardProps) {
  const glowClasses = {
    green: 'shadow-[0_0_20px_rgba(139,207,158,0.3)]',
    blue: 'shadow-[0_0_20px_rgba(47,164,255,0.3)]',
    red: 'shadow-[0_0_20px_rgba(229,83,61,0.3)]',
    yellow: 'shadow-[0_0_20px_rgba(245,166,35,0.3)]',
    none: '',
  }

  return (
    <div className={`card ${glowClasses[glow]} ${className}`}>
      {children}
    </div>
  )
}
