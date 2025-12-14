'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { SearchBar } from '@/components/ui/SearchBar'
import { EnhancedProductCard } from '@/components/ui/EnhancedProductCard'
import { TagChip } from '@/components/ui/TagChip'
import { Button } from '@/components/ui/Button'
import { products } from '@/lib/products'
import { Search, TrendingUp, Clock, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  
  const [searchTerm, setSearchTerm] = useState(query)
  const [isFocused, setIsFocused] = useState(false)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [wishlist, setWishlist] = useState<Set<string>>(new Set())
  const [compare, setCompare] = useState<Set<string>>(new Set())
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('recentSearches')
      if (saved) {
        setRecentSearches(JSON.parse(saved))
      }
    }
  }, [])
  
  const trendingSearches = [
    'Aviator',
    'Blue Light',
    'Titanium',
    'Cat Eye',
    'Round Frames',
    'Designer',
  ]
  
  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return []
    
    const term = searchTerm.toLowerCase()
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.frameMaterial.toLowerCase().includes(term) ||
        p.frameShape.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.colorVariants.some((c) => c.toLowerCase().includes(term))
    )
  }, [searchTerm])
  
  const autocompleteSuggestions = useMemo(() => {
    if (!searchTerm.trim() || searchTerm.length < 2) return []
    
    const term = searchTerm.toLowerCase()
    const suggestions = new Set<string>()
    
    products.forEach((p) => {
      if (p.name.toLowerCase().includes(term)) {
        suggestions.add(p.name)
      }
      if (p.frameMaterial.toLowerCase().includes(term)) {
        suggestions.add(p.frameMaterial)
      }
      if (p.frameShape.toLowerCase().includes(term)) {
        suggestions.add(p.frameShape)
      }
    })
    
    return Array.from(suggestions).slice(0, 5)
  }, [searchTerm])
  
  const handleSearch = (term: string) => {
    if (term.trim()) {
      const newRecent = [term, ...recentSearches.filter((s) => s !== term)].slice(0, 5)
      setRecentSearches(newRecent)
      if (typeof window !== 'undefined') {
        localStorage.setItem('recentSearches', JSON.stringify(newRecent))
      }
      setSearchTerm(term)
      setIsFocused(false)
    }
  }
  
  const clearRecentSearches = () => {
    setRecentSearches([])
    if (typeof window !== 'undefined') {
      localStorage.removeItem('recentSearches')
    }
  }
  
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Search Bar */}
          <div className="mb-12 relative">
            <div className="max-w-2xl mx-auto">
              <SearchBar
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch(searchTerm)
                  }
                }}
                placeholder="Search frames, materials, shapes..."
                className="w-full"
              />
              
              {/* Autocomplete Dropdown */}
              <AnimatePresence>
                {isFocused && (autocompleteSuggestions.length > 0 || recentSearches.length > 0) && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-accent border-2 border-ui-grey rounded-xl shadow-2xl z-50 max-h-96 overflow-y-auto"
                  >
                    {/* Autocomplete Suggestions */}
                    {autocompleteSuggestions.length > 0 && (
                      <div className="p-4 border-b-2 border-ui-grey">
                        <h3 className="text-sm font-semibold text-primary/70 mb-3">Suggestions</h3>
                        <div className="space-y-1">
                          {autocompleteSuggestions.map((suggestion) => (
                            <button
                              key={suggestion}
                              onClick={() => handleSearch(suggestion)}
                              className="w-full text-left px-4 py-2 hover:bg-ui-grey-light rounded-lg transition-colors duration-200 flex items-center gap-2"
                            >
                              <Search className="w-4 h-4 text-primary/70" />
                              <span className="text-primary">{suggestion}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Recent Searches */}
                    {recentSearches.length > 0 && (
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-sm font-semibold text-primary/70 flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            Recent Searches
                          </h3>
                          <button
                            onClick={clearRecentSearches}
                            className="text-xs text-primary/70 hover:text-secondary transition-colors duration-200"
                          >
                            Clear
                          </button>
                        </div>
                        <div className="space-y-1">
                          {recentSearches.map((search) => (
                            <button
                              key={search}
                              onClick={() => handleSearch(search)}
                              className="w-full text-left px-4 py-2 hover:bg-ui-grey-light rounded-lg transition-colors duration-200 flex items-center justify-between group"
                            >
                              <span className="text-primary">{search}</span>
                              <X className="w-4 h-4 text-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Trending Searches */}
                    <div className="p-4 border-t-2 border-ui-grey">
                      <h3 className="text-sm font-semibold text-primary/70 mb-3 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Trending Searches
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {trendingSearches.map((trend) => (
                          <button
                            key={trend}
                            onClick={() => handleSearch(trend)}
                            className="px-3 py-1 bg-ui-grey-light hover:bg-secondary hover:text-accent rounded-full text-sm text-primary transition-colors duration-200"
                          >
                            {trend}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          {/* Search Results */}
          {searchTerm && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-primary mb-2">
                  Search Results for "{searchTerm}"
                </h2>
                <p className="text-primary/70">
                  Found {searchResults.length} {searchResults.length === 1 ? 'product' : 'products'}
                </p>
              </div>
              
              {searchResults.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {searchResults.map((product, index) => (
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
                        onWishlistToggle={(id) => {
                          setWishlist((prev) => {
                            const newSet = new Set(prev)
                            if (newSet.has(id)) {
                              newSet.delete(id)
                            } else {
                              newSet.add(id)
                            }
                            return newSet
                          })
                        }}
                        onCompareToggle={(id) => {
                          setCompare((prev) => {
                            const newSet = new Set(prev)
                            if (newSet.has(id)) {
                              newSet.delete(id)
                            } else if (newSet.size < 4) {
                              newSet.add(id)
                            }
                            return newSet
                          })
                        }}
                      />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-xl text-primary/70 mb-4">No products found</p>
                  <p className="text-primary/70 mb-6">
                    Try adjusting your search terms or browse our categories
                  </p>
                  <Link href="/products">
                    <Button variant="primary">Browse All Products</Button>
                  </Link>
                </div>
              )}
            </div>
          )}
          
          {/* Empty State */}
          {!searchTerm && (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-ui-grey mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-primary mb-2">Start Searching</h2>
              <p className="text-primary/70 mb-6">
                Search for frames, materials, shapes, or browse trending searches
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {trendingSearches.map((trend) => (
                  <TagChip
                    key={trend}
                    label={trend}
                    onClick={() => handleSearch(trend)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

