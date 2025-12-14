'use client'

import React from 'react'
import { Card } from './Card'
import { Star, Quote } from 'lucide-react'

interface TestimonialCardProps {
  name: string
  role: string
  rating: number
  text: string
  avatar?: string
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  role,
  rating,
  text,
  avatar,
}) => {
  return (
    <Card variant="testimonial" className="h-full p-6">
      <Quote className="w-8 h-8 text-secondary mb-4" />
      <p className="text-primary mb-4 leading-relaxed">{text}</p>
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating
                ? 'fill-highlight text-highlight'
                : 'fill-ui-grey text-ui-grey'
            }`}
          />
        ))}
      </div>
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-accent font-semibold">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-primary">{name}</p>
          <p className="text-sm text-ui-grey">{role}</p>
        </div>
      </div>
    </Card>
  )
}

