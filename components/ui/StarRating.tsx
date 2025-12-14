'use client'

import React from 'react'
import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  maxRating?: number
  size?: 'sm' | 'md' | 'lg'
  interactive?: boolean
  onRatingChange?: (rating: number) => void
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
  size = 'md',
  interactive = false,
  onRatingChange,
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }
  
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxRating }).map((_, i) => {
        const starValue = i + 1
        const isFilled = starValue <= Math.floor(rating)
        const isHalfFilled = starValue - 0.5 <= rating && starValue > rating
        
        return (
          <button
            key={i}
            type={interactive ? 'button' : undefined}
            onClick={() => interactive && onRatingChange?.(starValue)}
            className={interactive ? 'cursor-pointer' : 'cursor-default'}
            disabled={!interactive}
          >
            <Star
              className={`${sizes[size]} ${
                isFilled
                  ? 'fill-highlight text-highlight'
                  : isHalfFilled
                  ? 'fill-highlight/50 text-highlight'
                  : 'fill-ui-grey text-ui-grey'
              } transition-colors duration-200`}
            />
          </button>
        )
      })}
    </div>
  )
}

