'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Filter, SlidersHorizontal } from 'lucide-react'
import { PriceSlider } from '../ui/PriceSlider'
import { TagChip } from '../ui/TagChip'
import { Button } from '../ui/Button'
import { frameMaterials, frameShapes, faceShapes, colors } from '@/lib/products'

interface FilterPanelProps {
  isOpen: boolean
  onClose: () => void
  variant?: 'drawer' | 'topbar'
  onFilterChange?: (filters: FilterState) => void
}

export interface FilterState {
  priceRange: { min: number; max: number }
  materials: string[]
  shapes: string[]
  genders: string[]
  colors: string[]
  faceShapes: string[]
  trending: boolean
  newArrivals: boolean
  onSale: boolean
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  isOpen,
  onClose,
  variant = 'drawer',
  onFilterChange,
}) => {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: { min: 0, max: 1000 },
    materials: [],
    shapes: [],
    genders: [],
    colors: [],
    faceShapes: [],
    trending: false,
    newArrivals: false,
    onSale: false,
  })
  
  const updateFilter = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange?.(newFilters)
  }
  
  const toggleArrayFilter = (key: 'materials' | 'shapes' | 'genders' | 'colors' | 'faceShapes', value: string) => {
    const current = filters[key]
    const newArray = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value]
    updateFilter(key, newArray)
  }
  
  const clearFilters = () => {
    const cleared = {
      priceRange: { min: 0, max: 1000 },
      materials: [],
      shapes: [],
      genders: [],
      colors: [],
      faceShapes: [],
      trending: false,
      newArrivals: false,
      onSale: false,
    }
    setFilters(cleared)
    onFilterChange?.(cleared)
  }
  
  if (variant === 'topbar') {
    return (
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-accent border-b-2 border-ui-grey shadow-lg"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5" />
                  Filters
                </h3>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-ui-grey-light rounded-lg transition-colors duration-300"
                >
                  <X className="w-5 h-5 text-primary" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Price Range</label>
                  <PriceSlider
                    min={0}
                    max={1000}
                    onChange={(min, max) => updateFilter('priceRange', { min, max })}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Quick Filters</label>
                  <div className="flex flex-wrap gap-2">
                    <TagChip
                      label="Trending"
                      active={filters.trending}
                      onClick={() => updateFilter('trending', !filters.trending)}
                    />
                    <TagChip
                      label="New Arrivals"
                      active={filters.newArrivals}
                      onClick={() => updateFilter('newArrivals', !filters.newArrivals)}
                    />
                    <TagChip
                      label="On Sale"
                      active={filters.onSale}
                      onClick={() => updateFilter('onSale', !filters.onSale)}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Frame Material</label>
                  <div className="flex flex-wrap gap-2">
                    {frameMaterials.map((material) => (
                      <TagChip
                        key={material}
                        label={material}
                        active={filters.materials.includes(material)}
                        onClick={() => toggleArrayFilter('materials', material)}
                      />
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Frame Shape</label>
                  <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                    {frameShapes.slice(0, 6).map((shape) => (
                      <TagChip
                        key={shape}
                        label={shape}
                        active={filters.shapes.includes(shape)}
                        onClick={() => toggleArrayFilter('shapes', shape)}
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end gap-4">
                <Button variant="ghost" onClick={clearFilters}>
                  Clear All
                </Button>
                <Button variant="primary" onClick={onClose}>
                  Apply Filters
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    )
  }
  
  // Drawer variant
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-accent shadow-2xl z-50 overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                  <Filter className="w-6 h-6" />
                  Filters
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-ui-grey-light rounded-lg transition-colors duration-300"
                >
                  <X className="w-6 h-6 text-primary" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Price Range</label>
                  <PriceSlider
                    min={0}
                    max={1000}
                    onChange={(min, max) => updateFilter('priceRange', { min, max })}
                  />
                </div>
                
                {/* Quick Filters */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Quick Filters</label>
                  <div className="flex flex-wrap gap-2">
                    <TagChip
                      label="Trending"
                      active={filters.trending}
                      onClick={() => updateFilter('trending', !filters.trending)}
                    />
                    <TagChip
                      label="New Arrivals"
                      active={filters.newArrivals}
                      onClick={() => updateFilter('newArrivals', !filters.newArrivals)}
                    />
                    <TagChip
                      label="On Sale"
                      active={filters.onSale}
                      onClick={() => updateFilter('onSale', !filters.onSale)}
                    />
                  </div>
                </div>
                
                {/* Gender */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Gender</label>
                  <div className="flex flex-wrap gap-2">
                    {['Men', 'Women', 'Unisex'].map((gender) => (
                      <TagChip
                        key={gender}
                        label={gender}
                        active={filters.genders.includes(gender)}
                        onClick={() => toggleArrayFilter('genders', gender)}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Frame Material */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Frame Material</label>
                  <div className="flex flex-wrap gap-2">
                    {frameMaterials.map((material) => (
                      <TagChip
                        key={material}
                        label={material}
                        active={filters.materials.includes(material)}
                        onClick={() => toggleArrayFilter('materials', material)}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Frame Shape */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Frame Shape</label>
                  <div className="flex flex-wrap gap-2">
                    {frameShapes.map((shape) => (
                      <TagChip
                        key={shape}
                        label={shape}
                        active={filters.shapes.includes(shape)}
                        onClick={() => toggleArrayFilter('shapes', shape)}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Colors */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Colors</label>
                  <div className="flex flex-wrap gap-2">
                    {colors.map((color) => (
                      <TagChip
                        key={color}
                        label={color}
                        active={filters.colors.includes(color)}
                        onClick={() => toggleArrayFilter('colors', color)}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Face Shape */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Face Shape Suitability</label>
                  <div className="flex flex-wrap gap-2">
                    {faceShapes.map((shape) => (
                      <TagChip
                        key={shape}
                        label={shape}
                        active={filters.faceShapes.includes(shape)}
                        onClick={() => toggleArrayFilter('faceShapes', shape)}
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex gap-4">
                <Button variant="ghost" onClick={clearFilters} className="flex-1">
                  Clear All
                </Button>
                <Button variant="primary" onClick={onClose} className="flex-1">
                  Apply Filters
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

