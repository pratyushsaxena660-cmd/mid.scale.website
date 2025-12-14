'use client'

import React from 'react'
import { Card } from './Card'
import { ArrowRight } from 'lucide-react'

interface CategoryCardProps {
  title: string
  description: string
  image?: string
  count?: number
  onClick?: () => void
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  title,
  description,
  image,
  count,
  onClick,
}) => {
  return (
    <Card variant="category" onClick={onClick} className="h-full p-6 flex flex-col">
      <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-accent text-2xl mb-4">
        {image || '👓'}
      </div>
      <h3 className="font-bold text-xl text-primary mb-2">{title}</h3>
      <p className="text-primary/70 mb-4 flex-grow">{description}</p>
      {count !== undefined && (
        <p className="text-sm text-ui-grey mb-4">{count} products</p>
      )}
      <button className="flex items-center gap-2 text-secondary font-semibold hover:gap-3 transition-all duration-300">
        Explore <ArrowRight className="w-4 h-4" />
      </button>
    </Card>
  )
}

