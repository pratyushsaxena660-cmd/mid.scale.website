'use client'

import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-primary dark:text-white mb-2">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent dark:bg-[#1A1A1A] dark:text-white dark:border-[#1A1A1A] ${
          error
            ? 'border-red-500'
            : 'border-ui-grey dark:border-[#1A1A1A] hover:border-ui-grey-dark dark:hover:border-[#2A2A2A]'
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  )
}

