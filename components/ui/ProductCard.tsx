'use client'

import React from 'react'
import { Card } from './Card'
import { Star } from 'lucide-react'
import Image from 'next/image'

interface ProductCardProps {
  title: string
  price: number
  originalPrice?: number
  rating: number
  image: string
  badge?: string
  onClick?: () => void
}

export const ProductCard: React.FC<ProductCardProps> = ({
  title,
  price,
  originalPrice,
  rating,
  image,
  badge,
  onClick,
}) => {
  return (
    <Card variant="product" onClick={onClick} className="h-full flex flex-col">
      <div className="relative aspect-square bg-ui-grey-light overflow-hidden">
        {badge && (
          <div className="absolute top-4 left-4 z-10 bg-highlight text-primary px-3 py-1 rounded-full text-xs font-semibold">
            {badge}
          </div>
        )}
        <div className="w-full h-full bg-gradient-to-br from-ui-grey-light to-ui-grey flex items-center justify-center">
          <span className="text-4xl">👓</span>
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-lg text-primary mb-2">{title}</h3>
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(rating)
                  ? 'fill-highlight text-highlight'
                  : 'fill-ui-grey text-ui-grey'
              }`}
            />
          ))}
          <span className="text-sm text-ui-grey ml-2">({rating})</span>
        </div>
        <div className="flex items-center gap-3 mt-auto">
          <span className="text-2xl font-bold text-primary">${price}</span>
          {originalPrice && (
            <span className="text-lg text-ui-grey line-through">${originalPrice}</span>
          )}
        </div>
      </div>
    </Card>
  )
}

