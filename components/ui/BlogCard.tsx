'use client'

import React from 'react'
import { Card } from './Card'
import { Calendar, ArrowRight } from 'lucide-react'

interface BlogCardProps {
  title: string
  excerpt: string
  date: string
  image?: string
  onClick?: () => void
}

export const BlogCard: React.FC<BlogCardProps> = ({
  title,
  excerpt,
  date,
  image,
  onClick,
}) => {
  return (
    <Card variant="blog" onClick={onClick} className="h-full flex flex-col">
      <div className="relative h-48 bg-gradient-to-br from-secondary to-highlight overflow-hidden">
        {image ? (
          <div className="w-full h-full bg-ui-grey-light flex items-center justify-center">
            <span className="text-4xl">📰</span>
          </div>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-ui-grey-light to-ui-grey flex items-center justify-center">
            <span className="text-4xl">📰</span>
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-sm text-ui-grey mb-3">
          <Calendar className="w-4 h-4" />
          <span>{date}</span>
        </div>
        <h3 className="font-bold text-xl text-primary mb-3">{title}</h3>
        <p className="text-primary/70 mb-4 flex-grow">{excerpt}</p>
        <button className="flex items-center gap-2 text-secondary font-semibold hover:gap-3 transition-all duration-300">
          Read More <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </Card>
  )
}

