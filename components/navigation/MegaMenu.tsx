'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronRight, Sparkles, Headphones } from 'lucide-react'
import { Button } from '../ui/Button'
import Link from 'next/link'

export const MegaMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(null)
  
  const categories = [
    {
      id: 'men',
      title: 'Men',
      image: '👔',
      subcategories: [
        {
          id: 'classic',
          title: 'Classic Frames',
          items: ['Aviator', 'Wayfarer', 'Round', 'Square'],
        },
        {
          id: 'modern',
          title: 'Modern Styles',
          items: ['Geometric', 'Minimalist', 'Bold', 'Designer'],
        },
        {
          id: 'sports',
          title: 'Sports',
          items: ['Performance', 'Wraparound', 'Lightweight', 'Durable'],
        },
        {
          id: 'designer',
          title: 'Designer',
          items: ['Luxury', 'Limited Edition', 'Premium', 'Exclusive'],
        },
      ],
    },
    {
      id: 'women',
      title: 'Women',
      image: '👗',
      subcategories: [
        {
          id: 'trendy',
          title: 'Trendy Frames',
          items: ['Cat Eye', 'Oversized', 'Butterfly', 'Geometric'],
        },
        {
          id: 'classic-women',
          title: 'Classic Styles',
          items: ['Round', 'Square', 'Aviator', 'Wayfarer'],
        },
        {
          id: 'designer-women',
          title: 'Designer',
          items: ['Luxury', 'Premium', 'Limited Edition', 'Exclusive'],
        },
        {
          id: 'colorful',
          title: 'Colorful Collection',
          items: ['Pink', 'Tortoise', 'Clear', 'Gold'],
        },
      ],
    },
    {
      id: 'unisex',
      title: 'Unisex',
      image: '👥',
      subcategories: [
        {
          id: 'versatile',
          title: 'Versatile Styles',
          items: ['Round', 'Square', 'Rectangle', 'Geometric'],
        },
        {
          id: 'minimalist',
          title: 'Minimalist',
          items: ['Thin Frames', 'Lightweight', 'Simple', 'Clean'],
        },
        {
          id: 'classic-unisex',
          title: 'Classic',
          items: ['Wayfarer', 'Aviator', 'Browline', 'Round'],
        },
      ],
    },
    {
      id: 'blue-light',
      title: 'Blue Light',
      image: '💻',
      subcategories: [
        {
          id: 'computer',
          title: 'Computer Glasses',
          items: ['Office', 'Gaming', 'Reading', 'All Day'],
        },
        {
          id: 'tech',
          title: 'Tech Protection',
          items: ['Blue Light Filter', 'Anti-Glare', 'UV Protection', 'Comfort'],
        },
      ],
    },
    {
      id: 'premium',
      title: 'Premium',
      image: '✨',
      subcategories: [
        {
          id: 'luxury',
          title: 'Luxury Collection',
          items: ['Titanium', 'Handcrafted', 'Limited Edition', 'Exclusive'],
        },
        {
          id: 'designer-premium',
          title: 'Designer',
          items: ['High-End', 'Premium Materials', 'Custom', 'Bespoke'],
        },
      ],
    },
    {
      id: 'virtual-tryon',
      title: 'Virtual Try-On',
      image: '🥽',
      isSpecial: true,
    },
    {
      id: 'brand-story',
      title: 'Brand Story',
      image: '📖',
      isSpecial: true,
    },
    {
      id: 'support',
      title: 'Support',
      image: '💬',
      isSpecial: true,
    },
  ]
  
  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => {
        setIsOpen(false)
        setActiveCategory(null)
        setActiveSubcategory(null)
      }}
    >
      <button className="flex items-center gap-1 text-primary dark:text-white font-medium hover:text-secondary transition-colors duration-300">
        Products
        <ChevronDown className={`w-4 h-4 dark:text-white transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-[900px] bg-accent dark:bg-[#121212] border-2 border-ui-grey dark:border-[#1A1A1A] rounded-xl shadow-2xl p-6 z-50"
          >
            <div className="grid grid-cols-4 gap-6">
              {/* Level 1: Main Categories */}
              <div className="col-span-1 border-r-2 border-ui-grey dark:border-[#1A1A1A] pr-6">
                {categories.map((category) => (
                  <div
                    key={category.id}
                    onMouseEnter={() => setActiveCategory(category.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors duration-300 ${
                      activeCategory === category.id ? 'bg-secondary/10 dark:bg-secondary/20' : 'hover:bg-ui-grey-light dark:hover:bg-[#1A1A1A]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{category.image}</span>
                      <div className="flex-1">
                        <h3 className="font-semibold text-primary dark:text-white text-sm">{category.title}</h3>
                        {category.isSpecial && (
                          <span className="text-xs text-secondary flex items-center gap-1 mt-1">
                            <Sparkles className="w-3 h-3" />
                            Special
                          </span>
                        )}
                      </div>
                      {!category.isSpecial && (
                        <ChevronRight className="w-4 h-4 text-primary/70 dark:text-white/70" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Level 2: Subcategories */}
              <div className="col-span-2 border-r-2 border-ui-grey dark:border-[#1A1A1A] pr-6">
                {activeCategory && (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCategory}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                    >
                      {categories.find((c) => c.id === activeCategory)?.isSpecial ? (
                        <div className="p-4">
                          <h3 className="font-bold text-lg text-primary dark:text-white mb-4">
                            {categories.find((c) => c.id === activeCategory)?.title}
                          </h3>
                          {activeCategory === 'virtual-tryon' && (
                            <Link href="/virtual-tryon">
                              <div className="bg-gradient-to-br from-secondary to-highlight p-6 rounded-xl text-center cursor-pointer hover:scale-105 transition-transform duration-300">
                                <span className="text-5xl mb-4 block">🥽</span>
                                <p className="text-primary dark:text-white font-semibold">Try Frames in 3D</p>
                                <p className="text-sm text-primary/70 dark:text-white/70 mt-2">See how they look on you</p>
                              </div>
                            </Link>
                          )}
                          {activeCategory === 'brand-story' && (
                            <Link href="/about">
                              <div className="space-y-3">
                                <p className="text-primary/70 dark:text-white/70">Learn about our mission, quality, and sustainability</p>
                                <Button variant="primary" size="sm">Read Our Story</Button>
                              </div>
                            </Link>
                          )}
                          {activeCategory === 'support' && (
                            <div className="space-y-3">
                              <div className="flex items-center gap-3 p-3 bg-ui-grey-light dark:bg-[#1A1A1A] rounded-lg">
                                <Headphones className="w-5 h-5 text-secondary" />
                                <div>
                                  <p className="font-semibold text-primary dark:text-white">24/7 Support</p>
                                  <p className="text-sm text-primary/70 dark:text-white/70">We're here to help</p>
                                </div>
                              </div>
                              <Link href="/contact">
                                <Button variant="primary" size="sm" className="w-full">Contact Us</Button>
                              </Link>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div>
                          <h3 className="font-bold text-lg text-primary dark:text-white mb-4">
                            {categories.find((c) => c.id === activeCategory)?.title}
                          </h3>
                          <div className="space-y-1">
                            {categories
                              .find((c) => c.id === activeCategory)
                              ?.subcategories?.map((subcategory) => (
                                <div
                                  key={subcategory.id}
                                  onMouseEnter={() => setActiveSubcategory(subcategory.id)}
                                  className={`p-3 rounded-lg cursor-pointer transition-colors duration-300 ${
                                    activeSubcategory === subcategory.id
                                      ? 'bg-secondary/10 dark:bg-secondary/20'
                                      : 'hover:bg-ui-grey-light dark:hover:bg-[#1A1A1A]'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="text-primary dark:text-white font-medium text-sm">
                                      {subcategory.title}
                                    </span>
                                    <ChevronRight className="w-4 h-4 text-primary/70 dark:text-white/70" />
                                  </div>
                                </div>
                              ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
              
              {/* Level 3: Items */}
              <div className="col-span-1">
                {activeSubcategory && (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSubcategory}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                    >
                      <h4 className="font-semibold text-primary dark:text-white mb-4 text-sm">
                        {categories
                          .find((c) => c.id === activeCategory)
                          ?.subcategories?.find((s) => s.id === activeSubcategory)?.title}
                      </h4>
                      <ul className="space-y-2">
                        {categories
                          .find((c) => c.id === activeCategory)
                          ?.subcategories?.find((s) => s.id === activeSubcategory)
                          ?.items.map((item) => (
                            <li key={item}>
                              <Link
                                href={`/products?category=${activeCategory}&filter=${item.toLowerCase()}`}
                                className="text-sm text-primary/70 dark:text-white/70 hover:text-secondary transition-colors duration-300 block py-1"
                              >
                                {item}
                              </Link>
                            </li>
                          ))}
                      </ul>
                      <Link href={`/products?category=${activeCategory}`}>
                        <Button variant="ghost" size="sm" className="w-full mt-4">
                          View All
                        </Button>
                      </Link>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

