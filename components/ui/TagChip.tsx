'use client'

import React from 'react'
import { X } from 'lucide-react'

interface TagChipProps {
  label: string
  onRemove?: () => void
  active?: boolean
  onClick?: () => void
}

export const TagChip: React.FC<TagChipProps> = ({
  label,
  onRemove,
  active = false,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all duration-300 ${
        active
          ? 'bg-primary text-accent border-primary'
          : 'bg-accent text-primary border-ui-grey hover:border-secondary'
      }`}
    >
      <span className="text-sm font-medium">{label}</span>
      {onRemove && (
        <X
          className="w-4 h-4"
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
        />
      )}
    </button>
  )
}

