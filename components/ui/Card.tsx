'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface CardProps {
  children: React.ReactNode
  variant?: 'product' | 'testimonial' | 'blog' | 'category'
  className?: string
  onClick?: () => void
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'product',
  className = '',
  onClick,
}) => {
  const baseStyles = 'rounded-xl overflow-hidden transition-all duration-300'
  
  const variants = {
    product: 'bg-accent border-2 border-ui-grey hover:border-secondary hover:shadow-xl cursor-pointer',
    testimonial: 'bg-ui-grey-light border-2 border-transparent hover:shadow-lg',
    blog: 'bg-accent border-2 border-ui-grey hover:border-primary hover:shadow-xl cursor-pointer',
    category: 'bg-gradient-to-br from-ui-grey-light to-accent border-2 border-ui-grey hover:border-secondary hover:shadow-xl cursor-pointer',
  }
  
  const Component = onClick ? motion.div : motion.div
  
  return (
    <Component
      whileHover={onClick ? { y: -4, scale: 1.02 } : {}}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </Component>
  )
}

