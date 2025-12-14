'use client'

import React, { useState, useMemo, useEffect } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { EnhancedProductCard } from '@/components/ui/EnhancedProductCard'
import { FilterPanel, FilterState } from '@/components/filters/FilterPanel'
import { Pagination } from '@/components/ui/Pagination'
import { Button } from '@/components/ui/Button'
import { products, categories } from '@/lib/products'
import { SlidersHorizontal, Grid, List, GitCompare } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function ProductsPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [filterVariant, setFilterVariant] = useState<'drawer' | 'topbar'>('drawer')
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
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
  const [wishlist, setWishlist] = useState<Set<string>>(new Set())
  const [compare, setCompare] = useState<Set<string>>(new Set())
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  
  // Load compare list from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('compareList')
      if (saved) {
        setCompare(new Set(JSON.parse(saved)))
      }
    }
  }, [])
  
  // Save compare list to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined' && compare.size > 0) {
      localStorage.setItem('compareList', JSON.stringify(Array.from(compare)))
    }
  }, [compare])
  
  const filteredProducts = useMemo(() => {
    let filtered = selectedCategory
      ? products.filter((p) => p.category === selectedCategory)
      : products
    
    // Apply filters
    if (filters.priceRange) {
      filtered = filtered.filter(
        (p) => p.price >= filters.priceRange.min && p.price <= filters.priceRange.max
      )
    }
    
    if (filters.materials.length > 0) {
      filtered = filtered.filter((p) => filters.materials.includes(p.frameMaterial))
    }
    
    if (filters.shapes.length > 0) {
      filtered = filtered.filter((p) => filters.shapes.includes(p.frameShape))
    }
    
    if (filters.genders.length > 0) {
      const genderMap: Record<string, string> = {
        Men: 'men',
        Women: 'women',
        Unisex: 'unisex',
      }
      filtered = filtered.filter((p) =>
        filters.genders.some((g) => p.category === genderMap[g])
      )
    }
    
    if (filters.colors.length > 0) {
      filtered = filtered.filter((p) =>
        p.colorVariants.some((c) => filters.colors.includes(c))
      )
    }
    
    if (filters.faceShapes.length > 0) {
      filtered = filtered.filter((p) =>
        p.faceShapeSuitability.some((fs) => filters.faceShapes.includes(fs))
      )
    }
    
    if (filters.trending) {
      filtered = filtered.filter((p) => p.isTrending)
    }
    
    if (filters.newArrivals) {
      filtered = filtered.filter((p) => p.isNew)
    }
    
    if (filters.onSale) {
      filtered = filtered.filter((p) => p.isOnSale)
    }
    
    return filtered
  }, [filters, selectedCategory])
  
  const productsPerPage = 12
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  )
  
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(productId)) {
        newSet.delete(productId)
      } else {
        newSet.add(productId)
      }
      return newSet
    })
  }
  
  const toggleCompare = (productId: string) => {
    setCompare((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(productId)) {
        newSet.delete(productId)
      } else if (newSet.size < 4) {
        newSet.add(productId)
      }
      if (typeof window !== 'undefined') {
        localStorage.setItem('compareList', JSON.stringify(Array.from(newSet)))
      }
      return newSet
    })
  }
  
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-primary mb-4">Product Catalogue</h1>
            <p className="text-lg text-primary/70">
              Discover our collection of {products.length} premium frames
            </p>
          </div>
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            <Button
              variant={selectedCategory === null ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setSelectedCategory(null)}
            >
              All Products
            </Button>
            <Button
              variant={selectedCategory === 'men' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setSelectedCategory('men')}
            >
              Men ({categories.men.length})
            </Button>
            <Button
              variant={selectedCategory === 'women' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setSelectedCategory('women')}
            >
              Women ({categories.women.length})
            </Button>
            <Button
              variant={selectedCategory === 'unisex' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setSelectedCategory('unisex')}
            >
              Unisex ({categories.unisex.length})
            </Button>
            <Button
              variant={selectedCategory === 'blue-light' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setSelectedCategory('blue-light')}
            >
              Blue Light ({categories['blue-light'].length})
            </Button>
          </div>
          
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => {
                  setIsFilterOpen(true)
                  setFilterVariant('drawer')
                }}
                className="flex items-center gap-2"
              >
                <SlidersHorizontal className="w-5 h-5" />
                Filters
              </Button>
              <span className="text-primary/70">
                {filteredProducts.length} products found
              </span>
              {compare.size > 0 && (
                <Link href="/compare">
                  <Button variant="secondary" className="flex items-center gap-2">
                    <GitCompare className="w-5 h-5" />
                    Compare ({compare.size})
                  </Button>
                </Link>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${
                  viewMode === 'grid'
                    ? 'bg-secondary text-accent'
                    : 'bg-ui-grey-light text-primary hover:bg-ui-grey'
                } transition-colors duration-300`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${
                  viewMode === 'list'
                    ? 'bg-secondary text-accent'
                    : 'bg-ui-grey-light text-primary hover:bg-ui-grey'
                } transition-colors duration-300`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Products Grid */}
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8'
                : 'space-y-6 mb-8'
            }
          >
            {paginatedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <EnhancedProductCard
                  product={product}
                  isInWishlist={wishlist.has(product.id)}
                  isInCompare={compare.has(product.id)}
                  onWishlistToggle={toggleWishlist}
                  onCompareToggle={toggleCompare}
                />
              </motion.div>
            ))}
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </div>
      
      <FilterPanel
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        variant={filterVariant}
        onFilterChange={setFilters}
      />
      
      <Footer />
    </div>
  )
}

