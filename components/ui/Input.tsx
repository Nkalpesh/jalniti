import { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export default function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {label}
        </label>
      )}
      <input
        className={`input-field ${error ? 'border-warning-red' : ''} ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-warning-red">{error}</p>
      )}
    </div>
  )
}
