'use client'

import React, { useState, useEffect } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import { EnhancedProductCard } from '@/components/ui/EnhancedProductCard'
import { products } from '@/lib/products'
import { X, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function ComparePage() {
  const [compareList, setCompareList] = useState<string[]>([])
  
  useEffect(() => {
    // Load from localStorage or state management
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('compareList')
      if (saved) {
        setCompareList(JSON.parse(saved))
      }
    }
  }, [])
  
  useEffect(() => {
    if (typeof window !== 'undefined' && compareList.length > 0) {
      localStorage.setItem('compareList', JSON.stringify(compareList))
    }
  }, [compareList])
  
  const compareProducts = products.filter((p) => compareList.includes(p.id))
  
  const removeProduct = (productId: string) => {
    setCompareList((prev) => prev.filter((id) => id !== productId))
  }
  
  if (compareProducts.length === 0) {
    return (
      <div className="min-h-screen bg-accent">
        <Header />
        <div className="pt-32 pb-20 px-4 text-center">
          <h1 className="text-4xl font-bold text-primary mb-4">Compare Products</h1>
          <p className="text-lg text-primary/70 mb-8">
            Add up to 4 products to compare their features side by side
          </p>
          <Link href="/products">
            <Button variant="primary" size="lg">
              Browse Products
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    )
  }
  
  const comparisonFields = [
    { label: 'Price', key: 'price' as const },
    { label: 'Material', key: 'frameMaterial' as const },
    { label: 'Shape', key: 'frameShape' as const },
    { label: 'Dimensions', key: 'dimensions' as const },
    { label: 'Weight', key: 'weight' as const },
    { label: 'Color Variants', key: 'colorVariants' as const },
    { label: 'Rating', key: 'rating' as const },
    { label: 'Popularity', key: 'popularity' as const },
    { label: 'Face Shape Suitability', key: 'faceShapeSuitability' as const },
  ]
  
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-primary mb-4">Product Comparison</h1>
            <p className="text-lg text-primary/70">
              Compare {compareProducts.length} of {4} products
            </p>
          </div>
          
          {/* Product Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {compareProducts.map((product) => (
              <div key={product.id} className="relative">
                <button
                  onClick={() => removeProduct(product.id)}
                  className="absolute top-2 right-2 z-10 p-2 bg-accent rounded-full shadow-lg hover:bg-ui-grey-light transition-colors duration-300"
                >
                  <X className="w-5 h-5 text-primary" />
                </button>
                <EnhancedProductCard
                  product={product}
                  onWishlistToggle={() => {}}
                  onCompareToggle={() => removeProduct(product.id)}
                  isInCompare={true}
                />
              </div>
            ))}
            
            {/* Add More Slots */}
            {compareProducts.length < 4 &&
              Array.from({ length: 4 - compareProducts.length }).map((_, i) => (
                <Link key={i} href="/products">
                  <div className="border-2 border-dashed border-ui-grey rounded-xl p-8 h-full flex flex-col items-center justify-center hover:border-secondary transition-colors duration-300 cursor-pointer">
                    <span className="text-4xl mb-4">+</span>
                    <p className="text-primary/70 text-center">Add Product to Compare</p>
                  </div>
                </Link>
              ))}
          </div>
          
          {/* Comparison Table */}
          <div className="bg-accent rounded-xl border-2 border-ui-grey overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-ui-grey-light">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold text-primary">Feature</th>
                    {compareProducts.map((product) => (
                      <th key={product.id} className="px-6 py-4 text-center font-semibold text-primary">
                        {product.name}
                      </th>
                    ))}
                    {compareProducts.length < 4 &&
                      Array.from({ length: 4 - compareProducts.length }).map((_, i) => (
                        <th key={`empty-${i}`} className="px-6 py-4"></th>
                      ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonFields.map((field, rowIndex) => (
                    <tr
                      key={field.key}
                      className={rowIndex % 2 === 0 ? 'bg-ui-grey-light/50' : 'bg-accent'}
                    >
                      <td className="px-6 py-4 font-medium text-primary">{field.label}</td>
                      {compareProducts.map((product) => (
                        <td key={product.id} className="px-6 py-4 text-center text-primary/70">
                          {field.key === 'price' && `$${product.price}`}
                          {field.key === 'frameMaterial' && product.frameMaterial}
                          {field.key === 'frameShape' && product.frameShape}
                          {field.key === 'dimensions' &&
                            `${product.dimensions.width}-${product.dimensions.bridge}-${product.dimensions.temple}`}
                          {field.key === 'weight' && `${product.weight}g`}
                          {field.key === 'colorVariants' && (
                            <div className="flex flex-wrap gap-1 justify-center">
                              {product.colorVariants.slice(0, 3).map((color) => (
                                <span
                                  key={color}
                                  className="text-xs px-2 py-1 bg-secondary/10 text-secondary rounded"
                                >
                                  {color}
                                </span>
                              ))}
                              {product.colorVariants.length > 3 && (
                                <span className="text-xs text-primary/70">
                                  +{product.colorVariants.length - 3}
                                </span>
                              )}
                            </div>
                          )}
                          {field.key === 'rating' && (
                            <div className="flex items-center justify-center gap-1">
                              <span className="font-semibold">{product.rating}</span>
                              <span className="text-highlight">★</span>
                            </div>
                          )}
                          {field.key === 'popularity' && `${product.popularity}%`}
                          {field.key === 'faceShapeSuitability' && (
                            <div className="flex flex-wrap gap-1 justify-center">
                              {product.faceShapeSuitability.map((shape) => (
                                <span
                                  key={shape}
                                  className="text-xs px-2 py-1 bg-highlight/20 text-primary rounded"
                                >
                                  {shape}
                                </span>
                              ))}
                            </div>
                          )}
                        </td>
                      ))}
                      {compareProducts.length < 4 &&
                        Array.from({ length: 4 - compareProducts.length }).map((_, i) => (
                          <td key={`empty-${i}`} className="px-6 py-4"></td>
                        ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="mt-8 flex justify-end gap-4">
            <Button variant="ghost" onClick={() => setCompareList([])}>
              <Trash2 className="w-5 h-5 mr-2" />
              Clear All
            </Button>
            <Link href="/products">
              <Button variant="primary">Add More Products</Button>
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

