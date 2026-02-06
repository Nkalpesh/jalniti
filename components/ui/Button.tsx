import { ReactNode, ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  size?: 'lg' | 'md' | 'sm'
  fullWidth?: boolean
}

export default function Button({
  children,
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
  className = '',
  ...props
}: ButtonProps) {
  const baseClasses = variant === 'primary' ? 'btn-primary' : 'btn-secondary'
  const sizeClasses = {
    lg: 'text-lg py-4 px-8 min-h-[56px]',
    md: 'text-base py-3 px-6 min-h-[48px]',
    sm: 'text-sm py-2 px-4 min-h-[40px]',
  }
  const widthClass = fullWidth ? 'w-full' : ''

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
