'use client'

import React, { useState } from 'react'
import { Card } from './Card'
import { Star, Heart, GitCompare } from 'lucide-react'
import { Product } from '@/lib/products'
import Link from 'next/link'

interface EnhancedProductCardProps {
  product: Product
  onWishlistToggle?: (productId: string) => void
  onCompareToggle?: (productId: string) => void
  isInWishlist?: boolean
  isInCompare?: boolean
}

export const EnhancedProductCard: React.FC<EnhancedProductCardProps> = ({
  product,
  onWishlistToggle,
  onCompareToggle,
  isInWishlist = false,
  isInCompare = false,
}) => {
  const [selectedColor, setSelectedColor] = useState(product.colorVariants[0])
  
  const badges = []
  if (product.isNew) badges.push('New')
  if (product.isTrending) badges.push('Trending')
  if (product.isOnSale) badges.push('Sale')
  
  return (
    <Card variant="product" className="h-full flex flex-col group">
      <Link href={`/products/${product.id}`} className="flex-grow flex flex-col">
        <div className="relative aspect-square bg-ui-grey-light overflow-hidden">
          {badges.length > 0 && (
            <div className="absolute top-4 left-4 z-10 flex gap-2">
              {badges.map((badge) => (
                <div
                  key={badge}
                  className="bg-highlight text-primary px-3 py-1 rounded-full text-xs font-semibold"
                >
                  {badge}
                </div>
              ))}
            </div>
          )}
          
          <div className="absolute top-4 right-4 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={(e) => {
                e.preventDefault()
                onWishlistToggle?.(product.id)
              }}
              className={`p-2 rounded-full ${
                isInWishlist
                  ? 'bg-secondary text-accent'
                  : 'bg-accent text-primary hover:bg-ui-grey-light'
              } shadow-lg transition-colors duration-300`}
            >
              <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
            </button>
          </div>
          
          <div className="w-full h-full bg-gradient-to-br from-ui-grey-light to-ui-grey flex items-center justify-center">
            <span className="text-6xl">👓</span>
          </div>
        </div>
        
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-semibold text-lg text-primary mb-2">{product.name}</h3>
          
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'fill-highlight text-highlight'
                    : 'fill-ui-grey text-ui-grey'
                }`}
              />
            ))}
            <span className="text-sm text-ui-grey ml-2">
              ({product.rating}) • {product.reviewCount} reviews
            </span>
          </div>
          
          <div className="mb-3">
            <p className="text-sm text-primary/70 mb-2">Colors:</p>
            <div className="flex gap-2 flex-wrap">
              {product.colorVariants.slice(0, 4).map((color) => (
                <button
                  key={color}
                  onClick={(e) => {
                    e.preventDefault()
                    setSelectedColor(color)
                  }}
                  className={`px-3 py-1 rounded-full text-xs border-2 transition-all duration-300 ${
                    selectedColor === color
                      ? 'border-secondary bg-secondary/10 text-secondary font-semibold'
                      : 'border-ui-grey text-primary hover:border-secondary'
                  }`}
                >
                  {color}
                </button>
              ))}
              {product.colorVariants.length > 4 && (
                <span className="text-xs text-ui-grey px-2 py-1">
                  +{product.colorVariants.length - 4}
                </span>
              )}
            </div>
          </div>
          
          <div className="mb-3">
            <p className="text-sm text-primary/70 mb-1">Lens Options:</p>
            <div className="flex gap-1 flex-wrap">
              {product.lensOptions.slice(0, 3).map((lens) => (
                <span
                  key={lens}
                  className="text-xs px-2 py-1 bg-ui-grey-light rounded text-primary"
                >
                  {lens}
                </span>
              ))}
              {product.lensOptions.length > 3 && (
                <span className="text-xs text-ui-grey px-2 py-1">
                  +{product.lensOptions.length - 3}
                </span>
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-auto pt-3 border-t-2 border-ui-grey">
            <div>
              <span className="text-2xl font-bold text-primary">${product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-ui-grey line-through ml-2">
                  ${product.originalPrice}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
      
      <div className="px-4 pb-4">
        <label className="flex items-center gap-2 cursor-pointer hover:text-secondary transition-colors duration-300">
          <input
            type="checkbox"
            checked={isInCompare}
            onChange={() => onCompareToggle?.(product.id)}
            className="w-4 h-4 text-secondary border-2 border-ui-grey rounded focus:ring-secondary"
          />
          <span className="text-sm text-primary flex items-center gap-1">
            <GitCompare className="w-4 h-4" />
            Compare
          </span>
        </label>
      </div>
    </Card>
  )
}

