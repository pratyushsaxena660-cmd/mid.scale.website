'use client'

import React from 'react'
import { Search } from 'lucide-react'

interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (value: string) => void
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  className = '',
  ...props
}) => {
  return (
    <div className={`relative ${className}`}>
      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-ui-grey dark:text-[#666666] w-5 h-5 pointer-events-none" />
      <input
        type="text"
        className="w-full pl-12 pr-4 py-3 border-2 border-ui-grey dark:border-[#1A1A1A] dark:bg-[#1A1A1A] dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all duration-300"
        placeholder="Search frames, lenses, brands..."
        {...props}
      />
    </div>
  )
}

